// Petlove, Especialista Mobile Flutter (remote, fintech). Portuguese posting.
// Focus: Flutter/Dart, fintech apps and embedded SDKs, release cycle, production quality, AI in development.
// Bovinoo (Flutter, bovinoo.app) is mentioned only in the summary; it is not in cv.js.
// Not covered by the CV (do not claim): POS terminals, OIDC/PKCE, certificate pinning/mTLS/RASP,
// platform channels, add-to-app, widget/golden/E2E tests, Swift, Vue/Nuxt, PCI DSS.

const variant = {
  slug: 'petlove-especialista-flutter-tev9',
  lang: 'pt',
  target: {
    company: 'Petlove',
    role: 'Especialista Mobile Flutter',
    url: 'https://petlove.jobs.recrut.ai/job/F9GXBJ',
  },

  headline: {
    en: 'Senior Mobile Engineer · Flutter, Android and SDKs',
    pt: 'Engenheiro Mobile Sênior · Flutter, Android e SDKs',
  },

  summary: {
    en: [
      'Mobile engineer with almost 10 years of experience, in native Android (Kotlin) and Flutter. I do my best work on code that other teams and apps depend on, like SDKs and platform pieces.',
      'At XP, an investment platform, I led the redesign of the real-time market data SDK shared by three apps and worked on the first phase of the migration to Flutter. At Thoughtworks I led the Android rebuild of Peloton’s Breathwrk app.',
      'I use AI coding agents every day. On my own, with a team of agents, I took Bovinoo from scratch to publication: a Flutter herd management app for iPhone and Android that works offline, on Firebase. I watch release health in Datadog and Firebase.',
    ],
    pt: [
      'Engenheiro mobile com quase 10 anos de experiência, em Android nativo (Kotlin) e Flutter. Meu melhor trabalho está no código de que outros times e apps dependem, como SDKs e peças de plataforma.',
      'Na XP, plataforma de investimentos, liderei a reformulação do SDK de dados de mercado em tempo real compartilhado por três apps e atuei na fase inicial da migração para Flutter. Na Thoughtworks, liderei a reconstrução Android do app Breathwrk, da Peloton.',
      'Uso agentes de IA de código no dia a dia. Sozinho, com um time de agentes, levei o Bovinoo do zero até a publicação: app Flutter de gestão de rebanho para iPhone e Android, que funciona offline, com Firebase. Acompanho a saúde dos releases no Datadog e no Firebase.',
    ],
  },

  experience: {
    thoughtworks: { bullets: ['tw-metrics', 'tw-ai', 'tw-release', 'tw-rewrite'] },
    luizalabs: { bullets: ['lz-lead', 'lz-queue', 'lz-warroom'] },
    xp: { bullets: ['xp-sse', 'xp-flutter', 'xp-tests', 'xp-release'] },
    snowman: false,
    totvs: false,
    softin: false,
  },

  skills: [
    { id: 'cross', items: ['Flutter', 'Dart', 'Kotlin Multiplatform'] },
    { id: 'android', items: ['Kotlin', 'Java', 'Jetpack Compose', 'Coroutines and Flow', 'Room', 'Retrofit', 'Hilt', 'Dagger'] },
    { id: 'arch', items: ['Clean Architecture', 'MVVM', 'SOLID', 'TDD', 'Unit testing', 'Code review', 'SDK design'] },
    { id: 'tools', items: ['AI-assisted development (Claude Code, Cursor)', 'Firebase', 'Feature flags (Remote Config)', 'CI/CD (Azure DevOps, GitHub Actions)', 'Datadog', 'Git'] },
  ],
};

export default variant;
