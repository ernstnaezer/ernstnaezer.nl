export const links = {
  email: 'info@ernstnaezer.nl',
  linkedin: 'https://www.linkedin.com/in/ernstnaezer/',
  github: 'https://github.com/ernstnaezer/',
}

export type Work = {
  period: string
  org: string
  role: string
  title: string
  featured?: boolean
  body: string[]
  links?: { label: string; href: string }[]
}

export const work: Work[] = [
  {
    period: '2024 – now',
    org: 'ANWB',
    role: 'Tribe Lead Developer Experience',
    title: 'Modernising IT at ANWB',
    featured: true,
    body: [
      'I sit on the Group IT management team and lead a department of around 40 people. We run business-critical applications, integration services and the platforms some 300 engineers use every day.',
      'I chair the Engineering Steering Committee. I also take regular shifts as Incident Manager, coordinating the response to major disruptions across ANWB.',
      'We’re moving responsibility for integrations to the teams that know the business processes best. We’ve also worked with Risk & Control to build approvals into the software release process, saving colleagues the work of collecting around 1,500 screenshots a year.',
    ],
  },
  {
    period: '2018 – 2024',
    org: 'NN Bank',
    role: 'Head of Engineering from 2021',
    title: 'Making NN',
    featured: true,
    body: [
      'At NN Bank I built an internal agency of around 40 engineers and designers from scratch. It gave us room to try a different way of working.',
      'Together with the Mortgages management team, we changed how we decided what to build. We agreed on which customer problem mattered most, then gave teams the freedom to work with customers to find out what helped.',
      'What started in Mortgages spread to six business lines across three parts of the company. As those teams took up the new approach, we moved the engineers and designers out of the agency and into the business lines themselves.',
    ],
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
    role: 'Enterprise Architect / Transformation Lead',
    title: 'API Thinking',
    body: [
      'I worked on ING’s international platform strategy and wrote guidelines for designing and managing APIs. In service blueprinting workshops, business colleagues, designers and engineers mapped customer journeys to the processes and systems behind them. A colleague and I trained more than 1,000 people across the bank.',
    ],
    links: [
      { label: 'Talk at WeAreDevelopers 2018', href: 'https://www.youtube.com/watch?v=loplIgGhDzw' },
    ],
  },
  {
    period: '2011 – 2014',
    org: 'Wincor Nixdorf',
    role: 'Engineering Manager',
    title: 'Aevi payments SDK',
    body: [
      'I built and led a team of five engineers in the Netherlands and the UK. We developed an Android toolkit that let developers without a payments background integrate secure card and contactless payments into their apps. A simulator let them try it out without a physical terminal.',
    ],
  },
  {
    period: '2007 – 2011',
    org: 'Mirabeau',
    role: 'Engineering Manager',
    title: 'Building the Rotterdam office',
    body: [
      'Mirabeau split its units once they grew beyond about 150 people to stay close to its clients. As the first engineer in the new Rotterdam office, I built a team of eight .NET engineers and took responsibility for the technical delivery of client projects.',
    ],
  },
  {
    period: '2002 – 2007',
    org: 'Auxilium',
    role: 'Lead Engineer',
    title: 'From websites to business applications',
    body: [
      'I led the move from content websites to business applications built on Castle MonoRail, introducing automated testing, version control and continuous integration. I was elected to the Castle Project committer team and helped other developers on the mailing list.',
    ],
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
    'I wrote the setting for my group. Since 2023 we’ve played more than twenty sessions, with around sixty characters, maps, handouts and generated artwork.',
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
