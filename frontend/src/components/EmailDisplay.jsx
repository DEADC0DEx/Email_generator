const rtl = { direction: 'rtl', textAlign: 'right' }

function jobTitle(email) {
  const { level, action, field } = email.job_title_parts
  const connector = email.lang === 'he' ? 'ב-' : 'of '
  return `${level} ${action} ${connector}${field}`
}

function EnEmail({ email }) {
  return (
    <div className="email-body">
      <p>Hi <strong>{email.first_name}</strong>,</p>
      <p>
        We couldn't be more thrilled that you've opened this email—it's like
        the cosmos aligned just for this moment!
      </p>
      <p>
        We're embarking on an epic quest at <strong>{email.company_name}</strong> to
        find a <strong>{jobTitle(email)}</strong>. Yes, you read that correctly—it's
        as extraordinary as it sounds.
      </p>
      <p>
        We're assembling a league of {email.linkedin_description}s who can
        seamlessly blend cutting-edge development with an unparalleled passion
        for <strong>{email.favorite_game}</strong>. Our last project
        involved <strong>{email.project_field}</strong>, and let's just say, it was
        a dimension-defying experience (we may have bent a few laws of physics).
      </p>
      <p>But let's delve into what truly sets us apart—our perks:</p>
      <ul>
        {email.benefits.map(b => <li key={b}><strong>{b}</strong></li>)}
        <li>And, of course, unlimited access to <strong>{email.office_feature}</strong></li>
      </ul>
      <p>
        Our company culture is as vibrant as a supernova. You'll often find us
        on <strong>{email.social_focus}</strong>, debating the strategies
        of <strong>{email.favorite_game}</strong> or sharing the latest memes from
        alternate realities. We believe that staying connected across all planes
        of existence fosters innovation.
      </p>
      <p>
        Oh, did we mention our mascot is a {email.mascot}? It occasionally roams
        the halls offering wisdom (or just looking for snacks).
      </p>
      <p>
        If you're ready to catapult your career into realms unexplored and join a
        team where the only limit is the multiverse itself, let's get in touch.
        We promise an adventure that's out of this world (literally).
      </p>
      <p>Looking forward to bending reality together!</p>
      <p>
        Best cosmic wishes,<br />
        The {email.company_name} Team
      </p>
      <p><em>P.S. Don't worry about the time difference—we operate across all timelines.</em></p>
    </div>
  )
}

function HeEmail({ email }) {
  return (
    <div className="email-body" style={rtl}>
      <p>היי <strong>{email.first_name}</strong>,</p>
      <p>
        אנחנו לא יכולים להיות יותר נרגשים שפתחת את המייל הזה—זה כמו
        שהקוסמוס התיישר רק עבור הרגע הזה!
      </p>
      <p>
        אנחנו יוצאים למסע אפי ב-<strong>{email.company_name}</strong> ומחפשים{' '}
        <strong>{jobTitle(email)}</strong>. כן, קראת נכון—זה מרגש כמו שזה נשמע.
      </p>
      <p>
        אנחנו מרכיבים קבוצה של {email.linkedin_description}ים שיכולים לשלב
        באופן חלקי בין מיומנויות פיתוח מתקדמות ותשוקה בלתי רגילה
        ל-<strong>{email.favorite_game}</strong>. הפרויקט האחרון שלנו
        כלל <strong>{email.project_field}</strong>, ונאמר שזו הייתה חוויה ששברה
        ממדים (אולי כופפנו כמה חוקי פיזיקה).
      </p>
      <p>אבל בוא נדבר על מה שבאמת מייחד אותנו—ההטבות שלנו:</p>
      <ul>
        {email.benefits.map(b => <li key={b}><strong>{b}</strong></li>)}
        <li>וכמובן, גישה בלתי מוגבלת ל-<strong>{email.office_feature}</strong></li>
      </ul>
      <p>
        התרבות הארגונית שלנו תוססת כמו סופרנובה. לעיתים קרובות תמצאו
        אותנו ב-<strong>{email.social_focus}</strong>, דנים באסטרטגיות
        של <strong>{email.favorite_game}</strong> או משתפים ממים מעולמות מקבילים.
        אנחנו מאמינים שתקשורת בכל הממדים מעודדת חדשנות.
      </p>
      <p>
        אה, הזכרנו שהקמע שלנו הוא {email.mascot}? הוא מדי פעם מסתובב
        במסדרונות ומציע חוכמה (או סתם מחפש חטיפים).
      </p>
      <p>
        אם אתה מוכן להטיס את הקריירה שלך למקומות לא מוכרים ולהצטרף לצוות
        שבו הגבול היחיד הוא היקום עצמו, בוא נדבר. אנחנו מבטיחים הרפתקה
        שהיא מעבר לעולם הזה (תרתי משמע).
      </p>
      <p>מצפים לכופף את המציאות יחד!</p>
      <p>
        מאחלים ברכות קוסמיות,<br />
        צוות {email.company_name}
      </p>
      <p><em>נ.ב. אל תדאג לגבי הפרשי הזמנים—אנחנו פועלים בכל צירי הזמן.</em></p>
    </div>
  )
}

export default function EmailDisplay({ email, onReset }) {
  return (
    <div className="email-display">
      <div className="email-card">
        {email.lang === 'he' ? <HeEmail email={email} /> : <EnEmail email={email} />}
      </div>
      <button className="reset-btn" onClick={onReset}>Generate another</button>
    </div>
  )
}
