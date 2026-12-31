// (passion)fruit — TouchDesigner particle piece (Notion PROJECT ARCHIVE 027).
// Concept text mirrors Notion 027; update Notion first, then here.
// "00a-": newest work goes first (filenames sort; aurora is 00b-).
export default {
  id: 'passionfruit',
  title: '(passion)fruit',
  emoji: '',
  category: 'realtime-generative',
  image: '/assets/works/works_passionfruit.jpg',
  body: [
    'The word is pulled apart on purpose: ==passion, and passionfruit==. Passion first meant suffering, from the Latin passio, and only later came to mean ardour.',
    'Getting the fruits to merge into something new took many versions. ==Some looked like chewing gum stuck to the pavement, some like a child’s bouncy ball, and some, tangled together, looked exactly like a virus.==',
    'And who is to say passion is not a virus inside the body?',
    'Everyone carries their own passion and their own pain, and ==the two are usually one thing seen from two sides==. Chasing the North Star, the flutter in your heart and the tiredness in your body are both real; climbing Kilimanjaro, the changing plants and the heavy pack are both real.',
    'Heat and undercurrent at once, changing, flowing, blending, diffusing. ==Ideals are like that, and so is life.==',
    'Twelve psychedelic half-cut passionfruits, first drawn in Midjourney, become particles on a 4×3 grid in TouchDesigner and GLSL. Neighbours fuse diffusely, one giving the rind and the other the pulp, each keeping its seeds. ==Heat on the surface, an undercurrent beneath==: everything drifts, nothing ever fully stops.',
    'Each 120-second cycle starts from the grid, but the fruits remember: seats and colours carry over and blend across cycles, and only after an 8-minute super-cycle ==do they all come home to the very first frame==.',
  ],
  links: [
    {
      label: 'watch on instagram',
      href: 'https://www.instagram.com/reel/DhmDczJTEE4/',
    },
  ],
  caseStudy: {
    goal: 'Make ardour and suffering ==move as one body==: twelve fruits that stay themselves while they keep running into each other, so heat and undercurrent are never separated.',
    tools: [
      'Midjourney (the twelve source fruits)',
      'TouchDesigner (GLSL Multi TOPs, Feedback TOP, Script TOP, instancing)',
      'GLSL (particle simulation, colour, sprites, post)',
      'Python (the schedule: cycles, carousels, super-cycle)',
    ],
    body: [
      {
        heading: 'concept',
        text: 'The title keeps the brackets because the word splits in two. ==Passion began as passio, suffering==, and only later became ardour; the fruit carries the same name. The merging went through many versions: some fusions sagged like gum on a pavement, some bounced like a child’s rubber ball, some tangled into something exactly like a virus. ==Who is to say passion is not a virus inside the body?== Chasing the North Star, the flutter in the heart and the tiredness in the body are both real; climbing Kilimanjaro, the changing plants and the heavy pack are both real. The piece wants that double feeling as motion: ==heat and undercurrent at once, changing, flowing, blending, diffusing==. Ideals are like that, and so is life.',
      },
      {
        heading: 'inspiration',
        list: [
          'Drake, Passionfruit (2017).',
          'The covers of PRISM OF no. 40, After Yang (memory and data editions): glowing butterflies in a grid on black, edges out of focus, colours bleeding into each other, film grain. ==A grid of separate things that still seem to breathe together.==',
        ],
      },
      {
        heading: 'how it works',
        list: [
          'Each fruit is sampled into particles from its Midjourney image, and every particle keeps a home position inside its fruit.',
          'A Script TOP holds the state of all twelve fruits (position, partner, approach, last position) and is read by every shader, so ==particles travel with their fruit== instead of being pushed around by a field.',
          'When two neighbours merge, they hybridise by layers: ==one gives the rind, the other the pulp, both keep their seeds==. They never collapse into one.',
          'Motion has four parts: 2×2 carousels that turn a quarter, a slow global current, an idle wander, and a soft push that keeps non-partners apart. Nobody is ever fully still.',
          'A feedback loop stores each fruit’s colour “genes”. Partners slowly absorb each other’s colour and slowly drift home.',
          'Time: a 120-second cycle that always starts on the 4×3 grid, with two carousels per cycle. Every fruit starts and stops on its own 0–2 s offset. Four cycles make an 8-minute super-cycle: each carousel turns a quarter per cycle, so after four quarters ==every seat and every colour is home, and the last frame is the first==.',
        ],
      },
      {
        heading: 'iterations',
        timeline: [
          {
            v: 'v1',
            date: '2026-12-31',
            title: 'Twelve fruits on a grid',
            chose: 'The Midjourney images laid out 4×3 in TouchDesigner as the baseline.',
          },
          {
            v: 'v2',
            date: '2026-12-31',
            title: 'Polar warp and SDF fusion',
            chose: 'Fruits as shapes that could melt into each other.',
            dropped: 'Both. ==They read as twelve separate objects==, never as one living surface.',
          },
          {
            v: 'v3',
            date: '2026-12-31',
            title: 'Particles',
            chose: 'Every fruit becomes particles; three merge slots move through the grid. The rule from here on: ==neighbours fuse, but never n into one==; not jelly, not blown sand.',
          },
          {
            v: 'v4',
            date: '2026-12-31',
            title: 'Merging without losing body',
            chose: 'Fixed a bug where the merge axis collapsed to zero, and limited blur to the moment of merging.',
            dropped: 'Averaging the two colours. The merged area ==lost density and turned flat and translucent==, with no material left in it.',
          },
          {
            v: 'v5',
            date: '2026-12-31',
            title: 'Rind and pulp',
            chose: 'Layer hybrids: one parent’s rind, the other’s pulp, both sets of seeds.',
            dropped: 'Interleaved petals and sectors. The overlaps washed out to white, and the repeated radial pattern ==read as biological, even unsettling, instead of as fruit==.',
          },
          {
            v: 'v6–v8',
            date: '2026-12-31',
            title: 'Everyone moves',
            chose: 'Her rule: not only the merging pairs, ==everyone moves and changes places==. Carousels, a slow current, wander and a soft push. Then calmed down: one carousel turn at a time, slower, a gentler current.',
            dropped: 'Pairwise orbit swaps; a busy version with two turns at once, which ==lost the grid as a readable structure==.',
            learned: 'More motion does not mean more life. The motion has to stay readable against the grid.',
          },
          {
            v: 'v9',
            date: '2026-12-31',
            title: 'Cycles',
            chose: 'A 120-second cycle that always starts on the standard grid.',
          },
          {
            v: 'v10',
            date: '2026-12-31',
            title: 'Genes do not reset',
            chose: 'Her critique: a cycle that resets is a loop, not a life. Seats now persist across cycles, colours drift through a feedback “gene” buffer, and ==every fruit starts and stops on its own offset== so the grid never moves like one machine.',
            dropped: 'A reverse carousel turn that took the fruits back. ==It read as a rewind==, which broke the sense of time moving forward.',
          },
          {
            v: 'v11',
            date: '2026-12-31',
            title: 'The last frame is the first',
            chose: 'She chose a super-cycle over a hard reset: four cycles, four quarter turns, colours guided home in the last one. ==After eight minutes the piece returns to its very first frame== without ever stopping.',
          },
        ],
      },
      {
        heading: 'who did what',
        text: 'The concept, the title, the twelve fruits and the references are hers. So are the rules that shaped the motion: no n-to-one, everyone moves, start from the grid, ==genes do not reset==, per-fruit offsets, no reverse turn, and the super-cycle. Most iterations above began with her critique of the previous version. The shaders and schedule were written with an AI coding assistant, ==tuned against her eye, frame by frame==.',
      },
      {
        heading: 'thinking',
        list: [
          'Passio. The same word holds the pain and the ardour, so the piece never lets them separate: ==every merge is a meeting and a loss of shape at once==.',
          'Change that remembers. A loop that resets is a screensaver. Letting seats and colours carry over makes each cycle a little different, ==like a life that returns to the same places but not as the same person==.',
          'Returning without stopping. The super-cycle comes home to the first frame through motion, not a cut.',
        ],
      },
      {
        heading: 'limits',
        list: [
          'It runs only inside TouchDesigner for now; there is no live web version yet.',
          'It renders at 1280×720. Larger screens or projection would need a higher-resolution pass.',
          'It does not respond to anyone. Heat and undercurrent are watched, not felt.',
          'No sound yet, although the piece began from a song.',
          'The fruits come from Midjourney; the shapes are generated, not drawn or photographed.',
        ],
      },
      { heading: 'next', text: 'A web version in GLSL, sound tied to the merges, and maybe a viewer’s presence as the current that pushes the fruits together.' },
    ],
  },
}
