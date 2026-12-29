/* QR Code Model 2, byte mode, error correction L, versions 1–5.
   Fixed mask 0. All supported versions use one Reed–Solomon block. */
window.CardQR = (() => {
  const specs = [[19,7],[34,10],[55,15],[80,20],[108,26]];
  function mul(x,y) {
    let z=0;
    for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x;}
    return z;
  }
  function parity(data,n) {
    let poly=[1],root=1;
    for(let i=0;i<n;i++){
      let next=Array(poly.length+1).fill(0);
      poly.forEach((v,j)=>{next[j]^=v;next[j+1]^=mul(v,root);});
      poly=next;root=mul(root,2);
    }
    let rem=Array(n).fill(0);
    for(const b of data){
      let f=b^rem.shift();rem.push(0);
      for(let j=0;j<n;j++)rem[j]^=mul(poly[j+1],f);
    }
    return rem;
  }
  function encode(str) {
    const bytes=Array.from(new TextEncoder().encode(str));
    const vi=specs.findIndex(([d])=>bytes.length*8+12<=d*8);
    if(vi<0)throw Error('주소가 QR코드 지원 길이를 초과했습니다.');
    const [cap,ecc]=specs[vi],v=vi+1,n=17+4*v,bits=[];
    function put(x,k){for(let i=k-1;i>=0;i--)bits.push((x>>>i)&1);}
    put(4,4);put(bytes.length,8);bytes.forEach(b=>put(b,8));
    put(0,Math.min(4,cap*8-bits.length));
    while(bits.length%8)bits.push(0);
    let data=[];
    for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));
    for(let i=0;data.length<cap;i++)data.push(i%2?0x11:0xec);
    const stream=data.concat(parity(data,ecc)).flatMap(b=>Array.from({length:8},(_,i)=>(b>>>(7-i))&1));
    const m=Array.from({length:n},()=>Array(n).fill(false));
    const fixed=Array.from({length:n},()=>Array(n).fill(false));
    function set(x,y,b){if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=!!b;fixed[y][x]=true;}}
    for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
    for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]]){
      for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){
        let d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4);
      }
    }
    if(v>1){let c=n-7;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(c+x,c+y,Math.max(Math.abs(x),Math.abs(y))!==1);}
    const fmt=0x77c4,bit=i=>(fmt>>>i)&1;
    for(let i=0;i<=5;i++)set(8,i,bit(i));
    set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));
    for(let i=9;i<15;i++)set(14-i,8,bit(i));
    for(let i=0;i<8;i++)set(n-1-i,8,bit(i));
    for(let i=8;i<15;i++)set(8,n-15+i,bit(i));
    set(8,n-8,true);
    let p=0,up=true;
    for(let right=n-1;right>=1;right-=2){
      if(right===6)right=5;
      for(let i=0;i<n;i++){
        let y=up?n-1-i:i;
        for(let j=0;j<2;j++){
          let x=right-j;
          if(!fixed[y][x]){let b=p<stream.length?stream[p++]:0;m[y][x]=!!(b^((x+y)%2===0?1:0));}
        }
      }
      up=!up;
    }
    return m;
  }
  function draw(canvas,str){
    const m=encode(str),quiet=4,scale=10,n=m.length;
    canvas.width=canvas.height=(n+quiet*2)*scale;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#000';m.forEach((row,y)=>row.forEach((b,x)=>{if(b)ctx.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);}));
  }
  return {encode,draw};
})();
