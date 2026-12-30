const fs = require('node:fs');
const assert = require('node:assert/strict');
const [dir,sha] = process.argv.slice(2);
process.chdir(dir);
const prefix = 'playground:';
const keys = ['tiny-dust-club-v1','tiny-dust-settings-v1','tiny-dust-before-import-v1','tiny-dust-before-farewell-v2','meow-mix-v2','dustgame-practice-mode','dustgame-entry-reload','dustgame-first-play-analytics'];
const seen = new Set();
for(const name of fs.readdirSync('.').filter(n=>/\.(html|mjs)$/.test(n))){
 let s=fs.readFileSync(name,'utf8');
 for(const key of keys){
  if(s.includes(key)) seen.add(key);
  s=s.replaceAll(key,prefix+key);
 }
 if(name==='practice-host.mjs'){
  s=s.replace('return [', "if(hostname==='crazyjamy.github.io') return location.pathname.startsWith('/playground/dustgame/');\n return [");
  assert(s.includes('location.pathname'));
 }
 if(name==='index.html'){
  s=s.replace(/<!-- web-analytics:start -->[\s\S]*?<!-- web-analytics:end -->/,'<meta name="robots" content="noindex">')
     .replaceAll('crazyjamy.github.io/dustgame/', 'crazyjamy.github.io/playground/dustgame/')
     .replace('<title>', '<title>[테스트] ');
  assert(!s.includes('googletagmanager.com'));
 }
 fs.writeFileSync(name,s);
}
assert.equal(seen.size,keys.length);
const version=JSON.parse(fs.readFileSync('VERSION.json'));
Object.assign(version,{sourceCommit:sha,basePath:'/playground/dustgame/',build:'preview-'+sha.slice(0,8)});
fs.writeFileSync('VERSION.json',JSON.stringify(version,null,2)+'\n');
