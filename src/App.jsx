import React from 'react';
import mascot from '../octopus-hero.webp';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="2ГИС — на главную">
          <span className="brand__mark">2</span>
          <span className="brand__name">ГИС</span>
        </a>
        <span className="topbar__label">РЕШЕНИЯ ДЛЯ БИЗНЕСА</span>
        <a className="topbar__link" href="#how">
          Как это работает <ArrowIcon />
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy">
            <div className="eyebrow"><span className="eyebrow__dot" /> 2ГИС ДЛЯ БИЗНЕСА</div>
            <h1 id="hero-title">Будьте рядом,<br /><em>когда вас ищут.</em></h1>
            <p className="hero__description">
              Покажите свой бизнес людям, которые выбирают место, услугу или маршрут поблизости.
            </p>
            <a className="button" href="#how">
              Посмотреть, как это работает <ArrowIcon />
            </a>
            <div className="hero__note">
              <span className="hero__note-mark">↗</span>
              <span>Путь клиента начинается с поиска</span>
            </div>
          </div>

          <div className="hero__visual" aria-label="Визуальная метафора: карта, маршрут и диалог">
            <div className="visual-orbit visual-orbit--one" />
            <div className="visual-orbit visual-orbit--two" />
            <div className="visual-card">
              <div className="visual-card__label">ГОРОД · ЛЮДИ · ДЕЛА</div>
              <img className="visual-card__image" src={mascot} alt="Зелёный осьминог с символами карты, маршрута и общения" />
              <div className="visual-card__caption">Каждая точка — повод встретиться.</div>
            </div>
            <div className="float-tag float-tag--top"><span className="float-tag__dot" /> Находят поблизости</div>
            <div className="float-tag float-tag--bottom">↗ <span>Выбирают по пути</span></div>
            <span className="visual-spark visual-spark--one" aria-hidden="true">✳</span>
            <span className="visual-spark visual-spark--two" aria-hidden="true">✦</span>
          </div>
        </section>

        <section className="how" id="how" aria-labelledby="how-title">
          <div className="how__heading">
            <div className="eyebrow eyebrow--muted">ЗНАКОМСТВО НАЧИНАЕТСЯ ЗДЕСЬ</div>
            <h2 id="how-title">От заметности —<br />к встрече.</h2>
          </div>
          <div className="how__content">
            <p className="how__intro">Расскажите о себе, покажите главное и помогите клиенту построить путь к вам.</p>
            <div className="steps">
              <div className="step"><span>01</span><strong>Покажите главное</strong></div>
              <div className="step"><span>02</span><strong>Будьте рядом</strong></div>
              <div className="step"><span>03</span><strong>Ведите к встрече</strong></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><span>2ГИС</span><span>Город начинается с точки на карте.</span></footer>
    </div>
  );
}

export default App;
