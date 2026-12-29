const fs=require('fs'),path=require('path');
for(const [source,target] of [['style.css','card-theme.css'],['card-data.js','card-profile.js'],['qr.js','card-qr.js'],['script.js','card-actions.js']]){
 fs.copyFileSync(path.join(__dirname,source),path.join(__dirname,'assets',target));
}
console.log('게시용 파일을 갱신했습니다.');
