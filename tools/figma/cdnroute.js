// The app loads lottie-web 5.12.2 from cdnjs. Sandboxes that can't reach cdnjs get the identical npm build instead.
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const CACHE=path.join(__dirname,'.cache');const FILE=path.join(CACHE,'package/build/player/lottie_light.min.js');
function ensure(){if(fs.existsSync(FILE))return;fs.mkdirSync(CACHE,{recursive:true});
 const tgz=execSync('npm pack lottie-web@5.12.2 --silent',{cwd:CACHE}).toString().trim().split('\n').pop();
 execSync(`tar -xzf "${tgz}"`,{cwd:CACHE})}
module.exports=async ctx=>{ensure();await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js',r=>r.fulfill({path:FILE,contentType:'application/javascript'}))};
