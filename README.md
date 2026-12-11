# HCMUE Timetable Planner V2

Website tÄ©nh, khÃ´ng cáº§n backend hoáº·c build.

## Triá»ƒn khai GitHub Pages
1. Táº¡o repository public má»›i `hcmue-timetable`.
2. Táº£i toÃ n bá»™ ná»™i dung thÆ° má»¥c nÃ y lÃªn nhÃ¡nh `main` (index.html vÃ  courses.json á»Ÿ root).
3. Settings â†’ Pages â†’ Build and deployment â†’ Deploy from a branch â†’ main â†’ /(root) â†’ Save.
4. Má»Ÿ URL Ä‘Æ°á»£c GitHub Pages hiá»ƒn thá»‹ sau khi build thÃ nh cÃ´ng.

## Dá»¯ liá»‡u
`courses.json` giá»¯ nguyÃªn ná»™i dung tá»‡p ngÆ°á»i dÃ¹ng cung cáº¥p, máº£ng object vá»›i cÃ¡c khÃ³a CurriculumID, ScheduleStudyUnitID, ScheduleStudyUnitName, Schedules, Credits, StudyUnitTypeName... Thay tá»‡p nÃ y Ä‘á»ƒ cáº­p nháº­t há»c pháº§n, hoáº·c náº¡p tá»‡p JSON/TXT ngay táº¡i giao diá»‡n. Náº¿u Ä‘á»•i há»c ká»³ cáº§n cáº­p nháº­t cÃ¡c tuáº§n Online vÃ  khung giá» trong app.js.

VLE khÃ´ng xuáº¥t hiá»‡n trong lá»‹ch, khÃ´ng chiáº¿m tiáº¿t, khÃ´ng tÃ­nh Ä‘iá»ƒm, khÃ´ng xuáº¥t CSV. Online váº«n chiáº¿m tiáº¿t. Dá»¯ liá»‡u bá»‹ cáº¯t hoáº·c thiáº¿u Ä‘Æ°á»£c Ä‘Ã¡nh dáº¥u; máº·c Ä‘á»‹nh cho phÃ©p xÃ©t nhÆ°ng Æ°u tiÃªn dá»¯ liá»‡u Ä‘áº§y Ä‘á»§. Quy táº¯c ghÃ©p LTâ€“TH suy ra theo mÃ£, khÃ´ng pháº£i xÃ¡c nháº­n cá»§a trÆ°á»ng. Giá»›i háº¡n 250.000 nÃºt/5 giÃ¢y. KhÃ´ng tá»± giáº£ láº­p lá»‹ch nghá»‰, thi, tiÃªn quyáº¿t hoáº·c chá»— trá»‘ng.

LÆ°u Ã½: GitHub Pages cÃ´ng khai dá»¯ liá»‡u (gá»“m tÃªn giáº£ng viÃªn vÃ  lá»‹ch); chá»‰ Ä‘Äƒng náº¿u Ä‘Æ°á»£c phÃ©p.

## Cháº¡y táº¡i mÃ¡y
`python -m http.server 8000` trong thÆ° má»¥c nÃ y, má»Ÿ http://localhost:8000. Hoáº·c má»Ÿ index.html rá»“i náº¡p courses.json thá»§ cÃ´ng.

## V3 (Ä‘ang phÃ¡t triá»ƒn)

- `data/semesters/2026-2027-hk2/calendar.json`: cáº¥u hÃ¬nh há»c ká»³ (tuáº§n online, khung giá», lá»‹ch Ä‘Äƒng kÃ½).
- `data/*.json`: CTÄT cá»§a 3 ngÃ nh (CNTT, SP Tin, CNGD) nháº­p tá»« fit-hcmue-docs báº±ng `node scripts/import-curricula/from-fit-docs.js catalog.mts`. **Dá»¯ liá»‡u chÆ°a xÃ¡c minh chÃ­nh thá»©c.** Xem `docs/CURRICULUM_COVERAGE.md`.
- Test: `node tests/smoke.test.js`, `node tests/solver-bruteforce.test.js` (so solver với vét cạn).
- ChÆ°a lÃ m: CTÄT 38 ngÃ nh cÃ²n láº¡i, tiÃªn quyáº¿t/há»c trÆ°á»›c/song hÃ nh, quyá»n Ä‘Äƒng kÃ½ theo lá»›p sinh viÃªn, Web Worker, so sÃ¡nh vá»›i vÃ©t cáº¡n, dark mode.

