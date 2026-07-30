import { FormEvent, useMemo, useState } from 'react'
import { jobs } from './data/jobs.ts'
import { ALL_CATEGORIES, filterJobs } from './lib/jobs.ts'

const EMAIL = 'shahar@ndgs.co.il'

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m14.5 5-7 7 7 7M8 12h10" />
  </svg>
)

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7.5 3.5 10 8 7.8 9.8c1.1 2.7 3.7 5.3 6.4 6.4L16 14l4.5 2.5-1.2 4c-.2.6-.8 1-1.5 1C9.4 21 3 14.6 2.5 6.2c0-.7.4-1.3 1-1.5l4-1.2Z" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-sun">
    <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none" />
    <path d="M12 2.5v2.5M12 19v2.5M4.5 12H2M22 12h-2.5M5.6 5.6 7.7 7.7M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3 5.6 18.4" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>
)

const MegaphoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 10v4h4l6 4V6L8 10zM16 9a3 3 0 0 1 0 6" />
  </svg>
)

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL_CATEGORIES)
  const [menuOpen, setMenuOpen] = useState(false)

  const categories = useMemo(
    () => [
      ALL_CATEGORIES,
      ...Array.from(new Set(jobs.map((job) => job.category))),
    ],
    [],
  )
  const visibleJobs = useMemo(
    () => filterJobs(jobs, query, category),
    [query, category],
  )

  function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const phone = String(data.get('phone') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`פנייה חדשה מהאתר — ${name}`)
    const body = encodeURIComponent(
      `שם: ${name}\nטלפון: ${phone}\n\n${message}`,
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>

      <header className={`site-header${menuOpen ? ' menu-open' : ''}`}>
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="קבוצת השחר החדש — דף הבית">
            <SunIcon />
            <span>
              <strong>קבוצת השחר החדש</strong>
              <small>NDGS GROUP</small>
            </span>
          </a>
          <nav id="site-nav" aria-label="ניווט ראשי">
            <a className="nav-active" href="#top" onClick={() => setMenuOpen(false)}>
              בית
            </a>
            <a href="#jobs" onClick={() => setMenuOpen(false)}>
              משרות חמות
            </a>
            <a href="#recruitment" onClick={() => setMenuOpen(false)}>
              למעסיקים
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              צור קשר
            </a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">
              {menuOpen ? 'סגירת התפריט' : 'פתיחת התפריט'}
            </span>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-orb" aria-hidden="true" />
          <div className="hero-shell shell">
            <div className="hero-copy">
              <h1>מצא את הג&apos;וב שמאיר לך את היום!</h1>
              <p className="hero-lead">
                הזדמנויות חמות. התאמה אישית. הצלחה מובטחת.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#jobs">
                  חפש משרות
                </a>
                <a className="button button-burgundy" href="#recruitment">
                  גלה טאלנטים
                </a>
              </div>
            </div>

            <div className="hero-cards">
              <a className="hero-card" href="#jobs">
                <SearchIcon />
                <span>משרות אחרונות</span>
              </a>
              <a className="hero-card" href="#jobs">
                <CalendarIcon />
                <span>משרות חמות</span>
              </a>
              <a className="hero-card" href="#why-us">
                <MegaphoneIcon />
                <span>מה חדש ב-NDGS</span>
              </a>
              <a className="hero-card hero-card-featured" href="#why-us">
                <MegaphoneIcon />
                <span>מה חדש ב-NDGS</span>
              </a>
            </div>
          </div>
        </section>

        <section className="intro" aria-label="התחומים שלנו">
          <div className="shell intro-grid">
            <p className="section-kicker">מה אנחנו עושים</p>
            <h2>שני תחומים. מטרה אחת: לקדם את הארגון שלכם.</h2>
            <p>
              אנחנו משלבים היכרות עם אנשים, תהליכים וטכנולוגיה כדי לתת
              לארגונים מענה מדויק — בלי רעש ובלי פתרונות מדף.
            </p>
          </div>
        </section>

        <section className="service-section" id="recruitment">
          <div className="shell service-grid">
            <div className="service-number" aria-hidden="true">
              01
            </div>
            <div className="service-copy">
              <p className="section-kicker">גיוס והשמת עובדים</p>
              <h2>לא רק קורות חיים. התאמה אמיתית.</h2>
              <p>
                אנחנו מנהלים תהליכי גיוס ממוקדים עבור תפקידי הנדסה, תוכנה,
                תעשייה, ניהול, כספים ומכירות — משלב הגדרת הצורך ועד החיבור
                הנכון.
              </p>
              <ul className="service-list">
                <li>איתור וגיוס בכירים ומנהלים</li>
                <li>גיוס מקצועי לתעשייה ולהייטק</li>
                <li>ליווי אישי למעסיקים ולמועמדים</li>
              </ul>
              <a className="text-link" href="#jobs">
                צפו במשרות הפתוחות <ArrowIcon />
              </a>
            </div>
            <div className="service-visual people-visual" aria-hidden="true">
              <div className="person person-a" />
              <div className="person person-b" />
              <div className="person person-c" />
              <span className="connection connection-a" />
              <span className="connection connection-b" />
            </div>
          </div>
        </section>

        <section className="service-section service-dark" id="it">
          <div className="shell service-grid">
            <div className="service-number" aria-hidden="true">
              02
            </div>
            <div className="service-copy">
              <p className="section-kicker">מיקור חוץ ופתרונות מחשוב</p>
              <h2>תשתית שקטה. עסק שעובד.</h2>
              <p>
                ניהול ותחזוקת מערכות המחשוב הארגוניות על ידי צוות מקצועי —
                מרשתות וענן ועד ציוד, אבטחה, רישוי ותמיכה שוטפת.
              </p>
              <ul className="service-list">
                <li>ניהול רשתות ופתרונות ענן</li>
                <li>אבטחת מידע, גיבוי ורישוי</li>
                <li>אספקת ציוד ותמיכה לעסקים</li>
              </ul>
              <a className="text-link" href="#contact">
                בואו נדבר על המערכות שלכם <ArrowIcon />
              </a>
            </div>
            <div className="service-visual network-visual" aria-hidden="true">
              <span className="network-ring ring-a" />
              <span className="network-ring ring-b" />
              <span className="network-node node-main">ND</span>
              <span className="network-node node-a" />
              <span className="network-node node-b" />
              <span className="network-node node-c" />
            </div>
          </div>
        </section>

        <section className="why-section" id="why-us">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">למה השחר החדש</p>
                <h2>ניסיון שרואים בדרך שבה אנחנו עובדים.</h2>
              </div>
              <p>
                אנחנו נשארים קרובים לתהליך, מבינים את הפרטים ומתקדמים יחד
                אתכם עד לתוצאה.
              </p>
            </div>
            <ol className="principles">
              <li>
                <span>01</span>
                <h3>ניסיון מוכח</h3>
                <p>יותר משני עשורים של עבודה עם חברות וארגונים מגוונים.</p>
              </li>
              <li>
                <span>02</span>
                <h3>צוות מקצועי</h3>
                <p>מגייסים ואנשי מערכות שמכירים את התחום מבפנים.</p>
              </li>
              <li>
                <span>03</span>
                <h3>פתרון מותאם</h3>
                <p>מקשיבים לצורך האמיתי ובונים את התהליך סביבו.</p>
              </li>
              <li>
                <span>04</span>
                <h3>יחס אישי</h3>
                <p>זמינות, אחריות ושותפות שלא נגמרת אחרי המסירה.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="jobs-section" id="jobs">
          <div className="shell">
            <div className="section-heading jobs-heading">
              <div>
                <p className="section-kicker">ההזדמנות הבאה שלכם</p>
                <h2>משרות פתוחות</h2>
              </div>
              <p>מצאו את התפקיד שמתאים לכם ושלחו אלינו קורות חיים.</p>
            </div>

            <div className="jobs-toolbar">
              <label className="search-box">
                <span className="sr-only">חיפוש משרה</span>
                <SearchIcon />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="חיפוש לפי תפקיד, תחום או אזור"
                />
              </label>
              <div className="category-list" aria-label="סינון לפי תחום">
                {categories.map((item) => (
                  <button
                    className={item === category ? 'active' : ''}
                    type="button"
                    key={item}
                    onClick={() => setCategory(item)}
                    aria-pressed={item === category}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <p className="result-count" aria-live="polite">
              {visibleJobs.length} משרות נמצאו
            </p>

            <div className="job-list">
              {visibleJobs.map((job) => {
                const subject = encodeURIComponent(`הגשת מועמדות: ${job.title}`)
                const body = encodeURIComponent(
                  `שלום,\n\nאשמח להגיש מועמדות למשרת ${job.title}.\n\nמצורפים קורות החיים שלי.`,
                )

                return (
                  <details className="job-row" key={job.id}>
                    <summary>
                      <span className="job-date">
                        {new Intl.DateTimeFormat('he-IL', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        }).format(new Date(job.publishedAt))}
                      </span>
                      <span className="job-title">
                        <strong>{job.title}</strong>
                        <small>
                          {job.category}
                          {job.location && ` · ${job.location}`}
                        </small>
                      </span>
                      <span className="job-toggle" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="job-detail">
                      <p>{job.summary}</p>
                      <a
                        className="button button-primary"
                        href={`mailto:${EMAIL}?subject=${subject}&body=${body}`}
                      >
                        הגשת מועמדות <MailIcon />
                      </a>
                      <small>יש לצרף קורות חיים להודעת המייל.</small>
                    </div>
                  </details>
                )
              })}
              {visibleJobs.length === 0 && (
                <div className="empty-state">
                  <h3>לא מצאנו משרה מתאימה לחיפוש הזה.</h3>
                  <p>נסו מונח אחר או הציגו את כל התחומים.</p>
                  <button
                    className="button button-outline"
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setCategory(ALL_CATEGORIES)
                    }}
                  >
                    איפוס החיפוש
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <p className="section-kicker">בואו נדבר</p>
              <h2>הצעד הבא מתחיל בשיחה.</h2>
              <p>
                מחפשים את העובד הבא, את המשרה הבאה או שותף לניהול המחשוב?
                ספרו לנו מה אתם צריכים.
              </p>
              <div className="contact-links">
                <a href="tel:048444700">
                  <PhoneIcon />
                  <span>
                    <small>משרד ראשי, יקנעם עילית</small>
                    <b dir="ltr">04-844-4700</b>
                  </span>
                </a>
                <a href="tel:0528866355">
                  <PhoneIcon />
                  <span>
                    <small>נייד</small>
                    <b dir="ltr">052-886-6355</b>
                  </span>
                </a>
                <a href={`mailto:${EMAIL}`}>
                  <MailIcon />
                  <span>
                    <small>דואר אלקטרוני</small>
                    <b>{EMAIL}</b>
                  </span>
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={sendContact}>
              <div className="form-row">
                <label>
                  שם מלא
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  טלפון
                  <input
                    name="phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    required
                  />
                </label>
              </div>
              <label>
                איך נוכל לעזור?
                <textarea name="message" rows={4} required />
              </label>
              <button className="button button-primary" type="submit">
                פתיחת הודעת מייל <ArrowIcon />
              </button>
              <small>הטופס יפתח הודעה מוכנה בתוכנת המייל שלכם.</small>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <div className="footer-social" aria-label="רשתות חברתיות">
            <a href="#contact" aria-label="Facebook">
              f
            </a>
            <a href="#contact" aria-label="X">
              x
            </a>
            <a href="#contact" aria-label="Instagram">
              ig
            </a>
          </div>
          <nav className="footer-nav" aria-label="ניווט תחתון">
            <a href="#top">בית</a>
            <a href="#jobs">משרות חמות</a>
            <a href="#recruitment">למעסיקים</a>
            <a href="#contact">צור קשר</a>
          </nav>
          <p>© {new Date().getFullYear()} NDGS Group</p>
        </div>
      </footer>
    </>
  )
}

export default App
