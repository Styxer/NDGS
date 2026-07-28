# NDGS website

האתר החדש של קבוצת השחר החדש. נבנה ב־React + TypeScript ומפורסם כאתר סטטי ב־GitHub Pages.

## עבודה מקומית

```bash
npm install
npm run dev
```

בדיקות ובניית production:

```bash
npm test
npm run build
```

## עדכון משרות

המשרות נמצאות ב־[`src/data/jobs.ts`](src/data/jobs.ts). מוסיפים או מסירים רשומה במערך `jobs`; רשימת התחומים והסינון מתעדכנים אוטומטית. התאריך נשמר בפורמט `YYYY-MM-DD`.

לאחר merge או push ל־`main`, ה־workflow שב־`.github/workflows/deploy.yml` בודק, בונה ומפרסם את האתר.

## הפעלת GitHub Pages

במאגר GitHub:

1. פתחו **Settings → Pages**.
2. תחת **Build and deployment**, בחרו **GitHub Actions**.
3. דחיפה ל־`main` תפעיל את הפרסום.

`vite.config.ts` משתמש ב־`base: './'`, ולכן הנכסים עובדים גם בכתובת פרויקט (`username.github.io/repository`) וגם לאחר מעבר לדומיין מותאם.

## חיבור ndgs.co.il

1. הגדירו ב־**Settings → Pages → Custom domain** את `ndgs.co.il`.
2. הוסיפו אצל ספק ה־DNS את רשומות GitHub Pages לפי [התיעוד הרשמי](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. הפעילו **Enforce HTTPS** לאחר שה־DNS אומת.
4. הוסיפו קובץ `public/CNAME` ובו שורה אחת: `ndgs.co.il`, כדי שההגדרה תישמר בפריסות.
