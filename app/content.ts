export const links = {
  email: 'info@ernstnaezer.nl',
  linkedin: 'https://www.linkedin.com/in/ernstnaezer/',
  github: 'https://github.com/ernstnaezer/',
}

export type Work = {
  period: string
  org: string
  title: string
  body: string
  links?: { label: string; href: string }[]
}

export const work: Work[] = [
  {
    period: '2024 – now',
    org: 'ANWB',
    title: 'Developer Experience',
    body:
      'I lead the department behind the engineering platforms that around 300 engineers build on. ' +
      'My product owners work as product managers: each owns a product vision for their platform, researches what engineers need, ' +
      'builds the roadmap, shapes the budget and manages the vendors. ' +
      'I drove a new integration architecture that puts API ownership with the product teams, replaced the API gateway, ' +
      'and built paved roads that make the secure, compliant path also the fastest one. ' +
      'I chair the Engineering Steering Committee and introduced AI-assisted engineering across teams.',
  },
  {
    period: '2018 – 2024',
    org: 'NN Bank',
    title: 'Making NN',
    body:
      'Changed how product teams get their work: management chooses the customer problem, teams own the solution. ' +
      'It started in Mortgages and became the way of working for six business lines. ' +
      'Built the engineering practice from zero to about 40 people, and a hiring process that brought in around 250 engineers.',
    links: [
      {
        label: 'NN Bank Annual Report 2022, p. 26–27',
        href: 'https://www.nn.nl/Download/Annual-Report-NN-Bank-2022.htm',
      },
    ],
  },
  {
    period: '2014 – 2018',
    org: 'ING',
    title: 'API Thinking',
    body:
      'Brought API-as-a-product thinking to ING. Wrote the internal guidelines for API design and governance, ' +
      'trained colleagues across the bank and spoke at international API conferences. ' +
      'Member of the API Con advisory board.',
    links: [
      { label: 'Talk at WeAreDevelopers 2018', href: 'https://www.youtube.com/watch?v=loplIgGhDzw' },
    ],
  },
  {
    period: '2011 – 2014',
    org: 'Wincor Nixdorf',
    title: 'Aevi payments SDK',
    body:
      'Made a complex payment terminal usable for developers without a payments background: ' +
      'an Android SDK that wraps card payments (including contactless), card readers and the receipt printer ' +
      'in simple APIs, with a simulator, sample apps and documentation.',
  },
  {
    period: '2007 – 2011',
    org: 'Mirabeau',
    title: 'Building the Rotterdam office',
    body:
      'Mirabeau split its units once they grew beyond about 150 people, to stay close to its clients. ' +
      'As one of the first engineers in the new Rotterdam office, I helped hire and build the engineering teams ' +
      'and set up the engineering practices.',
  },
  {
    period: '2002 – 2007',
    org: 'Auxilium',
    title: 'From websites to business applications',
    body:
      'Drove the move from building content websites to business applications on the Castle MonoRail framework, ' +
      'bringing in automated testing, version control, continuous integration and modern development practices. ' +
      'Elected to the Castle Project committer team; active on the mailing list, contributing improvements and helping the community.',
    links: [{ label: 'Castle MonoRail on GitHub', href: 'https://github.com/castleproject/MonoRail' }],
  },
]

export type Talk = { year: string; event: string; title: string; href?: string; kind?: string }

export const talks: Talk[] = [
  {
    year: '2018',
    event: 'WeAreDevelopers, Vienna',
    title: 'API Thinking: How We’re Shifting Our APIs Left',
    href: 'https://www.youtube.com/watch?v=loplIgGhDzw',
    kind: 'video',
  },
  {
    year: '2018',
    event: 'API Con, London',
    title: 'If your API is the answer, could you please rephrase the question?',
    href: 'https://apiconference.net/wp-content/uploads/2017/12/If_API_is_the_answer__could_you_please_rephrase_the_question_Ernst_Naezer_Flavia_Sequeira.pdf',
    kind: 'slides',
  },
  {
    year: '2017',
    event: 'API Con, Berlin',
    title: 'API Design is not to be left to Techies',
    href: 'https://apiconference.net/speaker/ernst-naezer/',
  },
  { year: '2017', event: 'Nordic APIs, Stockholm', title: 'From API Doing to API Thinking' },
  { year: '2016', event: 'XDConf', title: 'Machines of Experience' },
  {
    year: '2015',
    event: 'J-Fall',
    title: 'Use Docker to test microservices',
    href: 'https://videolibrary.teqnation.com/j-fall-2015-speaker-ernst-naezer-quinten-krijger-use-docker-to-test-microservices-ing/',
    kind: 'video',
  },
]

export type Demo = { title: string; party: string; note: string; href: string; thumb: string }

export const demos: Demo[] = [
  {
    title: 'Mycelium',
    party: 'Outline 2026',
    note: 'Real-time graphics on the CPU, no GPU. 5th place.',
    href: 'https://www.youtube.com/watch?v=WupwLL1DXkg',
    thumb: '/thumbs/mycelium.jpg',
  },
  {
    title: 'Excelence',
    party: 'Breakpoint 2009',
    note: 'A demo running inside Microsoft Excel.',
    href: 'https://www.youtube.com/watch?v=HZ6Q224UPkc',
    thumb: '/thumbs/breakpoint-2009.jpg',
  },
  {
    title: 'Orthicon',
    party: 'Evoke 1998',
    note: 'MS-DOS demo by Sub97.',
    href: 'https://www.youtube.com/watch?v=Rogqi5hvSXU',
    thumb: '/thumbs/evoke-1998.jpg',
  },
]

export const campaign = {
  title: 'Devil’s Fang',
  subtitle: 'A Call of Cthulhu campaign in a world of my own',
  body: [
    'Summer 1924. Five fresh Miskatonic graduates set out for a lake house in the New England highlands and end up stranded in Copper Hills, ' +
      'a former mining town where a strange white herb has taken over the fields.',
    'I wrote the setting and have been running it for my group since 2023: more than twenty sessions so far, ' +
      'around sixty characters, maps, handouts and generated artwork, all kept in one linked Obsidian vault. ' +
      'It is on a break while another game master runs something in between; we pick it up again next year.',
  ],
  figures: [
    { src: '/devils-fang/emily-henderson.jpg', name: 'Emily Henderson', role: 'The woman on the road' },
    { src: '/devils-fang/thomas-carter.jpg', name: 'Thomas Carter', role: 'Sheriff' },
    { src: '/devils-fang/mother-superior-agatha.jpg', name: 'Mother Superior Agatha', role: 'Orphanage' },
    { src: '/devils-fang/john-parker.jpg', name: 'John Parker', role: 'Reverend' },
    { src: '/devils-fang/aaron-grant.jpg', name: 'Aaron Grant', role: 'Enforcer' },
    { src: '/devils-fang/anatol-korzha-masked.jpg', name: 'Anatol Korzha', role: 'Masked' },
  ],
  feature: { src: '/devils-fang/devils-fang.jpg', title: 'Devil’s Fang, the herb', width: 816, height: 1456 },
}

export type Photo = { src: string; title: string; width: number; height: number }

export const photos: Photo[] = [
  { src: '/e-lvl-015.jpeg', title: 'Hasard de Cheratte', width: 1280, height: 841 },
  { src: '/e-lvl-044.jpeg', title: 'Hasard de Cheratte', width: 1280, height: 892 },
  { src: '/e-ilt-011.jpeg', title: 'Institut Joseph Lemaire, Tombeek', width: 947, height: 470 },
  { src: '/e-cmb-062.jpeg', title: 'Compagnie Maritime Belge', width: 1280, height: 839 },
]
