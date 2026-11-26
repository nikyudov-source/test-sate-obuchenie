import { ArrowDown, ArrowUpRight } from 'lucide-react'

const focusAreas = [
  {
    title: 'Визуальная система',
    text: 'Учусь собирать сайт как систему: типографика, сетка, цвет, состояния и ритм работают вместе, а не по отдельности.',
    tag: 'design foundation',
  },
  {
    title: 'Контент и смысл',
    text: 'Тренируюсь не просто делать красиво, а доводить мысль до человека: кто я, что предлагаю и почему это важно.',
    tag: 'content',
  },
  {
    title: 'Быстрый продакшн',
    text: 'Хочу уверенно идти от идеи и референса к живой странице: прототип, вёрстка, проверка, публикация.',
    tag: 'workflow',
  },
]

const outcomes = [
  'Портфолио, где каждый кейс выглядит осмысленно, а не как шаблон.',
  'Уверенная работа с визуальным стилем: от референса до готового интерфейса.',
  'Навык быстро превращать обучение в реальные проекты и понятные презентации.',
]

const steps = [
  {
    title: 'Собрать базу',
    text: 'Закрепить главные принципы: композиция, типографика, цвет, адаптивность и аккуратная работа с деталями.',
  },
  {
    title: 'Сделать серию работ',
    text: 'Оформить несколько сильных страниц и интерфейсов, где видно не только вкус, но и мышление.',
  },
  {
    title: 'Выйти в реальные задачи',
    text: 'Использовать курс как точку входа в проекты, где нужен и дизайн, и контент, и быстрая сборка результата.',
  },
]

function PathMap() {
  return (
    <svg className="path-map" viewBox="0 0 680 560" role="img" aria-label="Схема пути обучения">
      <path
        d="M76 78 C 244 38, 292 188, 468 164 C 560 151, 612 224, 566 300 C 515 385, 392 374, 326 438 C 267 496, 172 506, 92 462"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {[
        [76, 78],
        [468, 164],
        [566, 300],
        [326, 438],
        [92, 462],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="currentColor" />
      ))}
      <text x="76" y="48" fill="currentColor" fontSize="18" fontFamily="Manrope, sans-serif">
        старт
      </text>
      <text x="470" y="138" fill="currentColor" fontSize="18" fontFamily="Manrope, sans-serif">
        практика
      </text>
      <text x="330" y="520" fill="currentColor" fontSize="18" fontFamily="Manrope, sans-serif">
        после курса
      </text>
    </svg>
  )
}

export default function Home() {
  return (
    <main id="top" className="site-shell">
      <header className="topbar container-edge">
        <a className="wordmark text-link" href="#top" aria-label="К началу страницы">
          @evgeny974
        </a>
        <nav className="nav" aria-label="Основная навигация">
          <a className="text-link" href="#who">
            кто я
          </a>
          <a className="text-link" href="#learning">
            чему учусь
          </a>
          <a className="text-link" href="#goal">
            к чему иду
          </a>
        </nav>
      </header>

      <section className="hero container-edge" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">design &amp; content · обучение</p>
          <h1 id="hero-title" className="display">
            Я учусь делать дизайн, который доводит смысл до людей.
          </h1>
          <p className="lead">
            Это страница о моём курсе: кто я сейчас, что именно прокачиваю и к какому результату хочу прийти после обучения.
          </p>
          <div className="hero-actions">
            <a className="button" href="#path">
              Смотреть путь
              <ArrowDown aria-hidden="true" size={18} />
            </a>
            <a className="button button-ghost" href="#learning">
              Что изучаю
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
        <div className="hero-map" aria-hidden="true">
          <PathMap />
        </div>
      </section>

      <section id="who" className="section container-edge" aria-labelledby="who-title">
        <div className="section-label">кто я</div>
        <div className="section-body">
          <h2 id="who-title" className="section-title">
            Евгений, дизайн и контент.
          </h2>
          <p className="section-text">
            Я работаю на стыке визуала и смысла: люблю, когда интерфейс не просто красивый, а понятный; когда текст не заполняет место, а ведёт человека дальше. Сейчас я усиливаю эту связку через курс и практику.
          </p>
        </div>
      </section>

      <section id="learning" className="section container-edge" aria-labelledby="learning-title">
        <div className="section-label">чему обучаюсь</div>
        <div className="section-body">
          <h2 id="learning-title" className="section-title">
            Три фокуса, которые я сейчас собираю в одну систему.
          </h2>
          <div className="focus-list">
            {focusAreas.map((item) => (
              <article className="focus-row" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span>{item.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="goal" className="dark-section" aria-labelledby="goal-title">
        <div className="container-edge dark-inner">
          <p className="eyebrow dark-eyebrow">после курса</p>
          <h2 id="goal-title" className="dark-title">
            Хочу выйти не просто с пройденным материалом, а с рабочим способом делать сильные вещи.
          </h2>
          <div className="outcome-list">
            {outcomes.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="path" className="section container-edge" aria-labelledby="path-title">
        <div className="section-label">к чему хочу прийти</div>
        <div className="section-body">
          <h2 id="path-title" className="section-title">
            План после обучения – короткий и конкретный.
          </h2>
          <div className="steps">
            {steps.map((step, index) => (
              <article className="step" key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer container-edge">
        <div className="social-actions" aria-label="Ссылки на соцсети">
          <a
            className="social-button social-button--telegram"
            href="https://t.me/neurogalleryAI"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Открыть Telegram в новой вкладке"
          >
            <span className="social-button__wave" aria-hidden="true" />
            <span className="social-button__label">Телеграм</span>
          </a>
          <a
            className="social-button social-button--vk"
            href="https://vk.ru/mgt_74"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Открыть VK в новой вкладке"
          >
            <span className="social-button__wave" aria-hidden="true" />
            <span className="social-button__label">VK</span>
          </a>
        </div>
        <a className="text-link" href="#top">
          наверх
        </a>
      </footer>
    </main>
  )
}
