// Run with node tests/check.cjs. Use --export for a fresh task-api/ overlay.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script\s*>/i)[1];
const { LESSONS, CHAPTERS, catalog, challenges } = vm.runInNewContext(script + "\n;({LESSONS,CHAPTERS,catalog,challenges})", {
  document: { addEventListener() {} }
});
const ids = new Set(), files = new Map();
assert.equal(LESSONS.length,catalog.length,"All lessons must appear in the syllabus");
let cards = 0, quizzes = 0, scenes = 0, examples = 0;
for (const [i,lesson] of LESSONS.entries()) {
  const {id,simConfig:sim} = lesson;
  const [target,idx,prompt,hint,doc] = challenges[id];
  assert(prompt.fa && prompt.en && hint.fa && hint.en && doc, id);
  const matches = p=>Object.entries(target).every(([k,v])=>p[k]===v);
  assert(!matches(sim.defaultParams), id+" starts solved");
  assert.equal(lesson.num, i+1);
  assert(!ids.has(id));
  ids.add(id);
  assert(CHAPTERS.some(c=>c.id===lesson.chapterId), id);
  if(lesson.examples){
    assert.equal(lesson.examples.length,3,id);
    assert(lesson.outcomes.length>=2,id+" needs distinct predictions");
    for (const [j,example] of lesson.examples.entries()) {
      assert.equal(example.parts.length,3,id);
      assert(example.code.startsWith("<?php") && !example.code.includes("¤"),id);
      assert(example.code.includes(example.parts.join("\n")),id);
      assert(lesson.outcomes.includes(example.result),id);
      for (const lang of ["fa","en"]) {
        const steps=sim.getSteps({mode:String(j)},lang);
        assert.equal(steps.length,3,id);
        assert.equal(steps[0].layers[2].detail,"…",id);
        assert.equal(steps[1].layers[2].detail,"…",id);
        assert.deepEqual(Array.from(steps[2].layers,l=>l.detail),
          [example.literal, example.mid, example.result],id);
        assert.equal(steps[2].desc,example.reason[lang],id);
      }
      examples++;
    }
  }
  for (const q of lesson.quizzes) {
    assert(!ids.has(q.id), q.id);
    ids.add(q.id);
    for(const lang of ["fa","en"]) {
      const options=q.options[lang];
      assert(options[q.answer] && q.q[lang] && q.explain[lang], q.id);
      assert(options.length>1 && options.length===new Set(options).size,q.id+" duplicate answers");
    }
    quizzes++;
  }
  for(const card of lesson.cheatsheets) {
    if (card.file) {
      assert(/^(app|bootstrap|database|routes|tests)\/[\w/]+\.php$/.test(card.file));
      files.set(card.file, (files.get(card.file) || "") + card.code + "\n");
    }
    cards++;
  }
  let params = [{}];
  const controls = sim.renderControls(sim.defaultParams,"en");
  for (const [key,val] of Object.entries(sim.defaultParams)) {
    const values = new Set([val]);
    if(typeof val==="boolean") values.add(!val);
    const select = controls.match(new RegExp(`<select[^>]*data-sim-param="${key}"[^>]*>([\\s\\S]*?)</select>`));
    if(select) for(const m of select[1].matchAll(/value="([^"]+)"/g)) values.add(m[1]);
    const toggle = controls.match(new RegExp(`data-sim-set="${key}" data-val="([^"]+)"`));
    if(toggle) values.add(toggle[1]);
    if(typeof val==="number"){
      const input = controls.match(new RegExp(`<input[^>]*data-sim-param="${key}"[^>]*>`))[0];
      const attr = k=>Number(input.match(new RegExp(`${k}="(\\d+)"`))?.[1]||1);
      for(let n=attr("min");n<=attr("max");n+=attr("step")) values.add(n);
    }
    params = params.flatMap(p=>Array.from(values,v=>({...p,[key]:v})));
  }
  assert(params.some(matches), id+" unreachable challenge");
  for(const p of params) for(const lang of ["fa","en"]) {
    assert(!/<script\b/i.test(sim.renderControls(p,lang)), id);
    const steps = sim.getSteps(p,lang);
    assert(steps[idx], id+" invalid challenge step");
    assert(steps.length>1);
    for(const [k,s] of steps.entries()){
      assert(s.title && s.desc && s.pill && s.layers.length && s.code, id);
      const svg = sim.render3D(k,p,lang);
      assert(svg.includes("<svg") && svg.includes("</svg>") && !/NaN|undefined/.test(svg), id);
      scenes++;
    }
  }
}
console.log({ chapters: CHAPTERS.length, lessons: LESSONS.length, cards, quizzes, examples, scenes });
if (process.argv.includes("--export")) {
  const dest = path.join(root,"task-api");
  fs.mkdirSync(dest);
  for (const [file,code] of files) {
    const target = path.join(dest,file);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,code);
  }
  fs.copyFileSync(path.join(__dirname,"task-api.md"),path.join(dest,"README.md"));
  console.log("Exported",files.size,"files to",dest);
}
