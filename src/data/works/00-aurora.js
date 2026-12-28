// Aurora — her main 2028 portfolio piece (Notion PROJECT ARCHIVE 026).
// Source of truth for versions: poketto repo, docs/aurora-art-iterations.md.
// Source for concept / statement / thinking: Notion 026. Update both first,
// then mirror here. Ideas are NOT versions: only built changes get a v-number.
export default {
  id: 'aurora',
  title: 'aurora',
  emoji: '',
  category: 'realtime-generative',
  image: '/assets/works/works_aurora.jpg',
  body: [
    'Resonating with the aurora, from the other end of the Earth (working title).',
    'Most people will never stand under an aurora. ==This piece lets you hold one anyway==: the curtains of light line up along Earth’s magnetic field, and ==your hand takes hold of a field line==. Grip, and energy builds the way it does in the magnetotail; let go, and a substorm breaks across the sky.',
    'Every substorm is sent to everyone else who is watching, on the web or in the gallery, and lights their sky too: “==Somewhere on the other side of the Earth, someone let go.==”',
    'Real-time GLSL, Three.js, TouchDesigner and an Arduino magnetometer. ==Nine built versions so far==, and four ways to look: from the snow, from a space station, from the Moon, and the resonance itself.',
  ],
  links: [
    { label: 'resonate (live)', href: 'https://poketto.shiya9863.workers.dev/tools/aurora-art.html' },
    { label: 'walk', href: 'https://poketto.shiya9863.workers.dev/tools/aurora-world.html' },
    { label: 'station', href: 'https://poketto.shiya9863.workers.dev/tools/aurora-iss.html' },
    { label: 'moon', href: 'https://poketto.shiya9863.workers.dev/tools/aurora-moon.html' },
  ],
  caseStudy: {
    goal: 'Make a phenomenon most people can never reach into something they can take part in, and use it to ==put strangers, far apart, back into the same moment==.',
    tools: [
      'GLSL fragment shaders',
      'WebGL · Three.js r169',
      'MediaPipe Hand Landmarker',
      'Web Audio API',
      'Cloudflare Workers · Durable Objects (WebSocket)',
      'TouchDesigner (GLSL TOP, feedback TOPs, Python)',
      'Arduino · GY-271 magnetometer',
      'Python (shader generator, colour sampling)',
    ],
    body: [
      {
        heading: 'concept',
        text: 'The resonance is literary, not a frequency match. In a place the aurora never reaches, a visitor and the aurora answer each other. The rule is simple: ==grip gently and the light gathers to your hand==; let go and it breaks open; wave it around and it tears apart and goes out, leaving one line on the screen: “==The resonance has stopped. Imagination needs to be kept alive.==”',
      },
      {
        heading: 'the same instant',
        text: 'The concept the piece is growing toward. When an aurora breaks, a resident on the ground, a passenger in a plane, an astronaut on the space station and someone standing on the Moon ==all receive the same gift from the Earth at once==. They do not know each other and cannot see each other, but they share one aurora. Light needs about 1.3 seconds to reach the Moon, so “the same instant” is really “almost the same instant”, and ==that delay belongs in the piece==.',
      },
      {
        heading: 'statement (draft)',
        quote: [
          'Seen from the universe the Earth is so small it is almost negligible, and yet this ground holds so many moving stories, so many great inventions, so much laughter and so many tears.',
          'Nothing can stop us from loving the ground beneath our feet and measuring the world with our steps; nothing can stop us from looking up at the aurora and the stars.',
        ],
        note: 'Why now: in an age of fast AI and exponential technology, anxiety spreads and everything seems replaceable. The Renaissance turned the gaze from gods to people; this age can turn it from people to the heart.',
      },
      {
        heading: 'the science it stands on',
        text: 'From v2 on, ==every interaction is built on a real auroral or space phenomenon==.',
        list: [
          'Curtains follow magnetic field lines, so the hand holds a field line.',
          'Substorms: energy loads in the magnetotail (growth phase), then releases suddenly (expansion phase). ==Grip is the growth phase, letting go is the expansion==; the longer you hold, the bigger the substorm, and harder electrons push the lower edge deeper and pinker.',
          'One substorm runs along the whole auroral oval at once, which is why people in different countries see the same aurora on the same night. ==That is what the resonance channel sends.==',
          'Ground stations record substorms with magnetometers, so the installation’s physical input is ==a magnet near a magnetometer==.',
          'Earth’s chorus: plasma waves recorded in the radiation belts by NASA’s Van Allen Probes (University of Iowa, CC BY 3.0) push electrons into the atmosphere and cause pulsating aurora. The light pulses with the recording.',
          'Heights in kilometres: curtains 95–330 km with red tops, airglow near 90 km, the station at about 420 km, ==above the aurora==.',
          'The Moon has no global magnetic field and almost no air, so it has no aurora of its own. From there you watch Earth’s, and the piece says plainly where it brightens what the naked eye could barely see.',
        ],
      },
      {
        heading: 'system',
        architecture: {
          nodes: ['hand · magnet', 'grip · substorm', 'GLSL aurora', 'resonance relay', 'every open sky'],
          caption: 'One aurora, two forms. The web shader is the source; a Python script generates the TouchDesigner GLSL TOP from it, and the state logic is ported line by line, ==so both are always the same sky==. A Cloudflare Durable Object relays only substorm strength over WebSocket, ==stores nothing and carries no personal data==. A remote substorm arrives at 0.85× so your own is always the brightest.',
        },
      },
      {
        heading: 'designed in TouchDesigner, translated to the web',
        text: 'Long-exposure trails were designed as a TD feedback loop (feedback → decay → drift → blur → maximum), with values tuned by hand: base 0.73, boost 0.3, drift 0.001, blur size 1. Quiet most of the time; during a substorm the trails stretch to 0.98 and the whole sky leaves a mist of light. The loop was then rewritten in the web shader, frame-rate independent, so the effect stays live and interactive while ==the TD network remains the design document==.',
      },
      {
        heading: 'iterations',
        timeline: [
          {
            v: 'v1',
            date: '2026-11-10',
            title: 'Movement and sound wake the aurora',
            chose: 'Pointer, clicks and sound brighten the sky; stillness lets it fade into the closing line. Every response eases in over 1–3 s and out over 3–5 s.',
            dropped: 'The microphone, after five versions: speech barely registered, only blowing did. Sudden flashes felt crude against a soft, hazy mood.',
          },
          {
            v: 'v2',
            date: '2026-12-07',
            title: 'Averted vision and Earth’s chorus',
            chose: 'Only real phenomena from here on. Faint light is clearer in peripheral vision, so staring dims the aurora and the light blooms where you are not looking. Added the Van Allen chorus recording.',
            dropped: 'Tab-audio capture: fiddly, Chrome/Edge only, and silent on Spotify web.',
          },
          {
            v: 'v3',
            date: '2026-12-08',
            title: 'A camera reads your gaze',
            chose: 'Face tracking replaced the pointer as gaze; closing your eyes counted as holding.',
            learned: '==It failed.== The feedback was inverted, the rule was hidden, and the best moment happened while you looked away. A concept can be beautiful on paper and still not work as interaction: ==people need to see at once that they are the cause, and only then be surprised==.',
          },
          {
            v: 'v4',
            date: '2026-12-08',
            title: 'Holding a field line',
            chose: 'The hand gathers nearby curtains into one brighter band and sends ripples along them. Grip to load energy, release for a substorm; flailing tears the light. Hand tracking via MediaPipe, no calibration.',
            dropped: 'A glowing cursor that followed the hand. It looked like a game and broke the night. ==The hand now shows only through the light that gathers to it.==',
          },
          {
            v: 'installation',
            date: '2026-12-08',
            title: 'TouchDesigner + Arduino',
            chose: 'The same shader inside a GLSL TOP, generated from the web version. Bringing a magnet close disturbs the local field and loads energy; taking it away releases the substorm.',
          },
          {
            v: 'v5',
            date: '2026-12-09',
            title: 'Resonance across the Earth',
            chose: 'Any substorm, from the web or the gallery, breaks in every other open sky, with the line “Somewhere on the other side of the Earth, someone let go.” ==Without that line people would think the sky lit up by itself==, the v3 problem again.',
          },
          {
            v: 'v6',
            date: '2026-12-09 → 12-23',
            title: 'TouchDesigner as the design tool',
            chose: 'Rather than streaming TD or exporting video, effects are designed as node networks and translated into live web code, starting with long-exposure trails.',
          },
          {
            v: 'v7',
            date: '2026-12-23 → 12-28',
            title: 'Walking under the aurora',
            chose: 'A first-person snowy lakeshore in Three.js, with the curtains reaching overhead. Rippling lake, clustered trees, pin-prick stars, colour palettes sampled from reference photos, recorded footsteps in snow, a summit view, and a ragged lower edge that runs to the horizon.',
            dropped: 'A synthesised footstep sound (eerie), golden light copied from a sunset reference.',
            learned: '==Before borrowing light from a reference, ask where it comes from.== A night scene has no sun.',
          },
          {
            v: 'v8',
            date: '2026-12-28',
            title: 'Earth’s aurora seen from the Moon',
            chose: 'Earth hangs at true scale, a thin crescent with the auroral oval on its night side, offset from the pole and brightening with each substorm.',
            dropped: '“Walking into the aurora”: from inside, it is only an even grey-green fog.',
            learned: '==Something true but flat does not hold up just because it is true.==',
          },
          {
            v: 'v9',
            date: '2026-12-29',
            title: 'Space-station window',
            chose: 'A ray-marched view from 420 km, above the aurora: upright curtains with red tops, a thin band of airglow on the limb, orange city lights through moonlit cloud, the ground sliding past at 7.66 km/s.',
          },
        ],
      },
      { images: ['/assets/works/works_deep-dive_aurora_walk.jpg', '/assets/works/works_deep-dive_aurora_station.jpg', '/assets/works/works_deep-dive_aurora_moon.jpg'] },
      'Walk, station, moon: three of the four witnesses are built. Every frame is rendered live in the browser.',
      {
        heading: 'thinking',
        list: [
          'A signal waiting to be decoded. Seen from space the Earth barely changes, and the aurora is like a message sent outward. Its auroral kilometric radiation can only be heard from space. An astronaut who sees it might feel the Earth breathing, and less alone. People have decoded it for centuries, from the Finnish revontulet, “fox fires”, to spectroscopy.',
          'Briefly gorgeous. Fleeting, yet back every year, like cherry blossom and fireworks. The Pale Blue Dot and the Golden Record were both carried by Voyager 1: one is humanity’s deliberate signal, ==the aurora is the Earth’s own==.',
          'Small and great. Borders and wars keep dividing people, yet travellers and explorers still go out to discover, love and connect, and leave traces in poems, songs and words. The piece ==puts people who have been divided back into one moment==.',
        ],
      },
      {
        heading: 'reading list',
        list: [
          'Carl Sagan, Cosmos (1980) and Pale Blue Dot (1994)',
          'Carl Sagan et al., Murmurs of Earth (1978)',
          'Frank White, The Overview Effect (1987)',
          'Su Shi, Former Ode on the Red Cliff (1082)',
          'Umberto Eco, The Open Work (1962); Nicolas Bourriaud, Relational Aesthetics (1998)',
          'Olafur Eliasson, The Weather Project (2003); Rafael Lozano-Hemmer, Pulse Room (2006)',
        ],
      },
      { heading: 'next', text: 'A view from a plane window, between the clouds and the aurora, to complete the four witnesses. Then all four views joined to one resonance channel, so one substorm reaches them together, ==with the Moon 1.3 seconds behind==. Also: a light-polluted opening sky, the chorus in the installation, LED strips that colour the floor, and real tests with the Arduino and magnet.' },
    ],
  },
}
