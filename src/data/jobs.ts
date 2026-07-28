export type Job = {
  id: string
  title: string
  category: string
  location?: string
  summary: string
  publishedAt: string
}

export const jobs: Job[] = [
  {
    id: 'embedded-firmware-engineer',
    title: 'Embedded Firmware Engineer',
    category: 'תוכנה ואלקטרוניקה',
    location: 'צפון',
    summary:
      'פיתוח מערכות Embedded למיקרו־בקרים מתקדמים, עבודה בצוות הנדסי והובלת תהליכי פיתוח משלב האפיון ועד המסירה.',
    publishedAt: '2026-07-16',
  },
  {
    id: 'priority-implementer',
    title: 'מיישם/ת Priority',
    category: 'מערכות מידע',
    location: 'צפון',
    summary:
      'יישום ותמיכה במערכת Priority, ליווי תהליכים בתחומי לוגיסטיקה, מחסנים ומכירות ועבודה שוטפת מול משתמשי הארגון.',
    publishedAt: '2026-07-09',
  },
  {
    id: 'fpa-analyst',
    title: 'FP&A Analyst',
    category: 'כספים',
    location: 'מרכז',
    summary:
      'בקרה ותיאום דיווחים כספיים מחברות בנות, ניתוח תוצאות ותחזיות ותמיכה בתהליכי התכנון והתקציב של הקבוצה.',
    publishedAt: '2026-07-07',
  },
  {
    id: 'system-engineer',
    title: 'מהנדס/ת מערכת למחלקת פיתוח',
    category: 'הנדסה',
    location: 'צפון',
    summary:
      'הנדסת מערכת למוצר אלקטרו־מכני, כתיבת דרישות ומסמכים הנדסיים ושותפות בגיבוש מפת הדרכים הטכנולוגית.',
    publishedAt: '2026-07-06',
  },
  {
    id: 'procurement-economist',
    title: 'כלכלן/ית רכש',
    category: 'כספים',
    location: 'צפון',
    summary:
      'בקרות על הזמנות רכש, איתור חריגות, חישובי עלויות ועבודה מול ממשקים מסחריים ותפעוליים בארץ ובחו״ל.',
    publishedAt: '2026-07-05',
  },
  {
    id: 'export-veterinarian',
    title: 'וטרינר/ית למחלקת יצוא',
    category: 'מדעים',
    location: 'צפון',
    summary:
      'תמיכה מקצועית ועסקית בפעילות היצוא, קשר שוטף עם לקוחות בחו״ל וליווי מקצועי של מוצרים ותהליכים.',
    publishedAt: '2026-07-02',
  },
  {
    id: 'mechanical-packaging-engineer',
    title: 'מהנדס/ת זיווד',
    category: 'הנדסה',
    location: 'צפון',
    summary:
      'תכנון זיווד אלקטרוני משלב האפיון ועד העברה לייצור, כולל שרטוטים תלת־ממדיים ועבודה ב־SolidWorks.',
    publishedAt: '2026-06-21',
  },
  {
    id: 'commercial-litigation-lawyer',
    title: 'עורך/ת דין לליטיגציה מסחרית',
    category: 'משפטים',
    location: 'מרכז',
    summary:
      'ניהול הליכים בתחום הליטיגציה האזרחית־מסחרית והנדל״ן, מחקר משפטי, כתיבה והופעות בבתי משפט.',
    publishedAt: '2026-06-18',
  },
  {
    id: 'engineering-lead',
    title: 'מוביל/ת הנדסה',
    category: 'הנדסה',
    location: 'צפון',
    summary:
      'הובלת פעילות הנדסית ושינויים הנדסיים, תיעוד טכני, תמיכה בייצור וחיבור בין דרישות הלקוח לתכנון.',
    publishedAt: '2026-06-17',
  },
  {
    id: 'maintenance-technician',
    title: 'טכנאי/ת לתיקון רתכות וכלי עבודה',
    category: 'טכנאים',
    location: 'צפון',
    summary:
      'אבחון ותיקון רתכות וכלי עבודה, ניהול הטיפול משלב הקליטה ועד החזרת הציוד ללקוח.',
    publishedAt: '2026-07-12',
  },
  {
    id: 'pastry-chef',
    title: 'קונדיטור/ית לחדר אוכל',
    category: 'מזון',
    location: 'ירושלים',
    summary:
      'הכנת קינוחים על פי תפריט למטבח מוסדי, עבודה עצמאית בצוות ועמידה בסטנדרטים גבוהים של איכות ושירות.',
    publishedAt: '2026-07-21',
  },
  {
    id: 'project-instrument-technician',
    title: 'מכשירן/ית לתחום פרויקטים',
    category: 'טכנאים',
    location: 'צפון',
    summary:
      'התקנה, כיול ותחזוקה של מערכות מכשור בפרויקטים תעשייתיים, איתור תקלות ועבודה מול צוותי הנדסה.',
    publishedAt: '2026-06-14',
  },
]
