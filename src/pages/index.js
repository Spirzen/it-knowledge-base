import React, {lazy, Suspense} from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

import HomepageHeroSearch from '@site/src/components/HomepageHeroSearch';
import styles from './index.module.css';

const UniverseMap = lazy(() => import('@site/src/components/UniverseMap'));
const GettingStartedPaths = lazy(
  () => import('@site/src/components/GettingStartedPaths'),
);
const RandomArticle = lazy(() => import('@site/src/components/RandomArticle'));

const APK_DOWNLOAD_URL =
  'https://github.com/Spirzen/it-knowledge-base/releases/download/Mobile/it-universe.apk';
const UNIVERSE_URL = 'https://it-un.ru';
const INDEX_GUIDE_PATH =
  '/encyclopedia/1-basics/1-03-dorozhnaya-karta-izucheniya/101';

function HomeSectionFallback({minHeight = '12rem'}) {
  return (
    <div
      className={styles.sectionFallback}
      style={{minHeight}}
      aria-hidden="true"
    />
  );
}

function HomepageHeader() {
  return (
    <header className={styles.split}>
      <section className={clsx(styles.col, styles.colOpen)} aria-labelledby="spirzen-title">
        <p className={styles.kicker}>Открытая энциклопедия</p>
        <Heading as="h1" id="spirzen-title" className={styles.splitTitle}>
          Spirzen
        </Heading>
        <p className={styles.splitLead}>
          Систематизированные знания по информационным технологиям. Бесплатно,
          без рекламы и без регистрации. Интерактив живёт прямо в статье.
        </p>
        <div className={styles.splitSlot}>
          <HomepageHeroSearch align="start" />
        </div>
        <div className={styles.splitActions}>
          <Link className={clsx(styles.splitBtn, styles.splitBtnInk)} to="/section/basics">
            Начать с основ
          </Link>
          <Link className={clsx(styles.splitBtn, styles.splitBtnGhost)} to="/about/interactive">
            Витрина
          </Link>
        </div>
        <div className={styles.splitLinks}>
          <Link to="/encyclopedia/1-basics/1-035-bazovaya-informatika/101">
            Компьютерная грамотность с нуля
          </Link>
          <Link to={INDEX_GUIDE_PATH}>
            Указатель — где и о чём почитать
          </Link>
          <a href={APK_DOWNLOAD_URL} download="it-universe.apk">
            Приложение для Android
          </a>
        </div>
      </section>

      <section className={clsx(styles.col, styles.colSchool)} aria-labelledby="school-title">
        <div className={styles.splitStars} aria-hidden="true" />
        <p className={clsx(styles.kicker, styles.kickerSchool)}>Школа</p>
        <Heading as="h2" id="school-title" className={styles.splitTitle}>
          Вселенная ИТ
        </Heading>
        <p className={styles.splitLead}>
          Вселенная информационных технологий. Карта прокачки, тренажёры и
          симуляторы — когда энциклопедии уже мало и нужен путь.
        </p>
        <ol className={clsx(styles.splitSlot, styles.splitPoints)}>
          <li><b>01</b><span>Уровни от грамотности до инфраструктуры</span></li>
          <li><b>02</b><span>Тренажёры, квизы и симулятор компании</span></li>
          <li><b>03</b><span>Часть материалов открыта без оплаты</span></li>
        </ol>
        <div className={styles.splitActions}>
          <a className={clsx(styles.splitBtn, styles.splitBtnLight)} href={UNIVERSE_URL}>
            Перейти на it-un.ru
          </a>
          <a className={clsx(styles.splitBtn, styles.splitBtnLine)} href="https://www.it-un.ru/universe">
            Презентация
          </a>
        </div>
        <div className={styles.splitLinks}>
          <a href="https://www.it-un.ru/tariffs">Тарифы</a>
        </div>
      </section>

      <div className={styles.seam} aria-hidden="true"><span>IT</span></div>
    </header>
  );
}

function HomepageDiscover() {
  return (
    <section className={styles.discoverSection} aria-label="Случайная статья">
      <div className="container">
        <div className={styles.discoverCard}>
          <Suspense fallback={<HomeSectionFallback minHeight="8rem" />}>
            <RandomArticle variant="discover" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function HomepageInteractive() {
  return (
    <section className={styles.homeSection} aria-labelledby="home-interactive-title">
      <div className="container">
        <div className={clsx('home-panel', styles.homePanel)}>
          <Heading as="h2" className={styles.sectionTitle} id="home-interactive-title">
            Интерактив в каждой теме
          </Heading>
          <p className={styles.sectionLead}>
            В энциклопедии встроены сотни кастомных компонентов — тренажёры клавиатуры и
            Office, визуализаторы алгоритмов и нейросетей, схемы сети и инфраструктуры,
            эмуляторы Git, SQL, Docker и многое другое. Нажимайте, переключайте режимы и
            сразу видите, как устроена тема — без установки ПО и без отрыва от текста.
          </p>
          <div className={styles.interactiveActions}>
            <Link
              className="button button--primary button--lg"
              to="/about/interactive"
              prefetch={false}>
              Витрина
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="https://lab.spirzen.ru/lab/Планы%20развития/7">
              Навигатор
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/encyclopedia/1-basics/1-03-dorozhnaya-karta-izucheniya/1">
              Дорожная карта
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomepageFeatures() {
  const features = [
    {
      title: 'Энциклопедия',
      description: 'Систематизированный справочник по всем аспектам информационных технологий.',
      link: '/encyclopedia/intro',
      isWide: true,
    },
    {
      title: 'Инструменты',
      description: 'Обзоры, гайды и практические рекомендации по использованию технологий и ПО.',
      link: 'https://tools.spirzen.ru/tools/intro',
      isWide: true,
    },
    {
      title: 'Глоссарий',
      description: 'Алфавитный справочник терминов, понятий и аббревиатур в области IT.',
      link: 'https://terms.spirzen.ru/glossary/intro',
    },
    {
      title: 'Лаборатория',
      description: 'Практические задания, упражнения и примеры кода для закрепления навыков.',
      link: 'https://lab.spirzen.ru/lab/intro',
    },
    {
      title: 'Контекст',
      description: 'Погружение в отрасли: финансы, здравоохранение, образование, игры и др.',
      link: '/context/intro',
    },
    {
      title: 'Философия',
      description: 'Размышления о культуре разработки, этике, подходах и будущем технологий.',
      link: '/philosophy/intro',
    },
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <Heading as="h2" className={styles.sectionTitle}>
              Форматы контента
            </Heading>
            <p className={clsx(styles.sectionLead, styles.featuresLead)}>
              Энциклопедия первична. Затем - дополнительный контент.
            </p>
          </div>
        </div>

        <div className={styles.featuresSection}>
          <div className={styles['cards-grid']}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={clsx(
                  'feature-card',
                  styles['feature-card'],
                  feature.isWide && 'feature-card--wide',
                  feature.isWide && styles['feature-card--wide'],
                )}>
                <Heading as="h3">{feature.title}</Heading>
                <p>{feature.description}</p>
                <Link
                  className={`button button--outline button--primary ${styles['feature-cta']}`}
                  to={feature.link}>
                  Изучить раздел
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Spirzen"
      description="Открытая энциклопедия по информационным технологиям"
      paddingTop={false}
      paddingBottom={false}>
      <HomepageHeader />
      <main>
        <Suspense fallback={<HomeSectionFallback minHeight="20rem" />}>
          <UniverseMap />
        </Suspense>
        <Suspense fallback={<HomeSectionFallback minHeight="16rem" />}>
          <GettingStartedPaths />
        </Suspense>
        <HomepageInteractive />
        <HomepageDiscover />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
