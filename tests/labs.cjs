// node tests/labs.cjs [path-to-fresh-laravel-12] [php executable]
// node tests/labs.cjs --export  (write the three runnable variants per lab)
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script\s*>/i)[1];
const labs = vm.runInNewContext(src + '\n;labs', { document:{addEventListener(){}} });
const exporting = process.argv[2] === '--export';
const dest = exporting ? path.join(root, 'labs') : path.resolve(process.argv[2] || root);
const php = process.argv[3] || 'php';
const hasLaravel = fs.existsSync(path.join(dest,'artisan'));
const args = process.env.LAB_PHP_EXTENSIONS?.split(',').flatMap(x=>['-d','extension='+x]) || [];
const summary=['# PHP 8.4 + Laravel 12',''];
if (exporting) fs.mkdirSync(dest);
let failures=0, checked=0;
for (const lab of labs) {
  if (!exporting && lab.isLaravel && !hasLaravel) continue;
  const dir=lab.isLaravel?'Laravel':'PHP';
  if(exporting) {
    fs.mkdirSync(path.join(dest,dir),{recursive:true});
    summary.push('## '+lab.title.fa+' / '+lab.title.en,'');
  }
  for(const [i,v] of lab.examples.entries()) {
    const file=lab.id+'-'+(i+1)+'.php';
    if(exporting) {
      fs.writeFileSync(path.join(dest,dir,file),v.code,{flag:'wx'});
      summary.push('    '+dir+'/'+file+'   '+v.literal+'  →  '+v.result);
    } else {
      const result=spawnSync(php,[...args,'-d','display_errors=1','-d','error_reporting=32767'],{
        cwd:dest,input:v.code,encoding:'utf8',timeout:12000});
      if(result.error)throw result.error;
      if(result.status!==0 || result.stdout.trim()!==v.result || result.stderr.trim()) {
        failures++;
        if(failures<=15) console.error(file, 'expected',v.result,
          'actual',(result.stdout+result.stderr).trim().slice(0,320));
      }
    }
    checked++;
  }
  summary.push('');
}
if(exporting) {
  fs.writeFileSync(path.join(dest,'examples.md'),summary.join('\n'));
  fs.copyFileSync(path.join(__dirname,'labs.md'),path.join(dest,'README.md'));
}
console.log(exporting?'Exported':'Executed',checked,'examples,',failures,'failures');
if(failures) process.exitCode=1;
