// Nhập dữ liệu tạm từ fit-hcmue-docs (catalog.mts). Dữ liệu nguồn tự ghi "verified:false" nên mọi bản ghi giữ trạng thái unverified.
const fs=require('fs');
const src=process.argv[2]||'catalog.mts',url='https://github.com/remyvnkhiemtruong/fit-hcmue-docs/blob/main/docs/.vitepress/data/catalog.mts';
const t=fs.readFileSync(src,'utf8');
function arr(name){const i=t.indexOf('export const '+name);const s=t.indexOf('[',t.indexOf('=',i));let d=0,k=s,str=false;for(;k<t.length;k++){const c=t[k];if(str){if(c==='\\')k++;else if(c==='"')str=false;continue}if(c==='"')str=true;else if(c==='[')d++;else if(c===']'&&--d===0)break}return JSON.parse(t.slice(s,k+1))}
const majors=arr('majors'),courses=arr('courses'),placements=arr('placements'),cohorts=arr('cohorts');
const retrievedAt=new Date().toISOString().slice(0,10);
const meta={sourceUrl:url,sourceTitle:'fit-hcmue-docs catalog.mts (dữ liệu tạm, chưa xác minh chính thức)',retrievedAt,verificationStatus:'unverified'};
const out=(f,o)=>{fs.mkdirSync('data',{recursive:true});fs.writeFileSync('data/'+f,JSON.stringify(o,null,1))};
out('programs.json',majors.map(m=>({majorCode:m.code,id:m.id,short:m.short,name:m.name,curriculumVersion:m.version,...meta})));
out('course-catalog.json',courses.map(c=>({curriculumId:c.code,name:c.name})));
out('curriculum-placements.json',placements.map(p=>({major:p.major,curriculumVersion:p.version,curriculumId:p.course,term:p.term,credits:p.credits,requirement:p.requirement,sourcePage:p.source,...meta})));
out('cohorts.json',cohorts.map(c=>({id:c.id,admissionYear:c.startYear,programs:c.programs,verificationStatus:'unverified'})));
out('sources.json',[{...meta,notes:'Chưa đọc được CTĐT chính thức của trường (trang tra cứu dùng iframe Google Apps Script). Chỉ có 3 ngành: CNTT, SP Tin, CNGD.'}]);
// Báo cáo độ phủ so với courses.json
const raw=JSON.parse(fs.readFileSync('courses.json','utf8').replace(/^\uFEFF/,''));
const open=new Set(raw.map(r=>r.CurriculumID)),inCur=new Set(placements.map(p=>p.course));
const lines=['# Độ phủ chương trình đào tạo','',`Cập nhật: ${retrievedAt}. Tất cả dữ liệu dưới đây là **chưa xác minh** (unverified).`,'',
'| Chỉ số | Giá trị |','|---|---|',
`| Ngành đã nhập | ${majors.length} / 41 ngành trong danh mục khởi tạo |`,
`| Ngành xác minh chính thức | 0 |`,
`| Phiên bản CTĐT đã nhập | ${new Set(placements.map(p=>p.major+'/'+p.version)).size} (đều "du-lieu-hien-co") |`,
`| Mã học phần duy nhất trong CTĐT | ${inCur.size} |`,
`| Học phần CTĐT có lớp mở HK2 2026-2027 | ${[...inCur].filter(c=>open.has(c)).length} |`,
`| Học phần CTĐT chưa mở lớp | ${[...inCur].filter(c=>!open.has(c)).length} |`,
`| Mã học phần mở lớp nhưng chưa thuộc CTĐT đã nhập | ${[...open].filter(c=>!inCur.has(c)).length} (do mới có 3 ngành) |`,'',
'## Ngành đã nhập','',...majors.map(m=>`- ${m.code} ${m.name} (${placements.filter(p=>p.major===m.id).length} học phần)`),'',
'## Chưa làm được','','- 38 ngành còn lại trong danh mục khởi tạo chưa có dữ liệu.','- Nguồn chính thức (hcmue.edu.vn, trang CTĐT toàn trường, fit.hcmue.edu.vn) chưa được đọc; chưa có số quyết định, trang tài liệu hay tiên quyết đã xác minh.','- Quan hệ tiên quyết/học trước/song hành chưa được nhập.'];
fs.writeFileSync('docs/CURRICULUM_COVERAGE.md',lines.join('\n')+'\n');
console.log(lines.slice(4,13).join('\n'));