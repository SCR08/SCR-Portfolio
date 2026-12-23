const fs = require('fs')
const studies = require('../src/components/CaseStudy/studies.json')
const template = fs.readFileSync('build/index.html','utf8')
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
for(const [slug,study] of Object.entries(studies)){
  const dir = 'build/work/'+slug
  fs.mkdirSync(dir,{recursive:true})
  const html = template.replace(/<title>.*?<\/title>/,'<title>'+escape(study.name)+' | Sebastian Cruz</title>')
    .replace(/name="description" content="[^"]*"/,'name="description" content="'+escape(study.intro)+'"')
  fs.writeFileSync(dir+'/index.html',html)
}
