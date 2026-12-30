const fs=require('fs'),path=require('path');
for(const [source,target] of [['style.css','card-theme-contact.css'],['card-data.js','card-profile-contact.js'],['qr.js','card-qr.js'],['script.js','card-actions-contact.js']]){
 fs.copyFileSync(path.join(__dirname,source),path.join(__dirname,'assets',target));
}
console.log('게시용 파일을 갱신했습니다.');
