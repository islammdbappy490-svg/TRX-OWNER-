const fs=require('fs');const JavaScriptObfuscator=require('javascript-obfuscator');
const source=fs.readFileSync('app.js','utf8');
const result=JavaScriptObfuscator.obfuscate(source,{compact:true,controlFlowFlattening:false,deadCodeInjection:false,stringArray:true,stringArrayEncoding:['base64'],stringArrayThreshold:0.65});
fs.writeFileSync('app.obf.js',result.getObfuscatedCode());
fs.unlinkSync('app.js'); // do not publish the readable client source as a static asset
console.log('Client script obfuscated; readable source removed from deployment output.');
