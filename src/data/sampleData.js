/* ────────────────────────────────────────────────────────────────
   AquiraCraft · Anniversary Experience
   ────────────────────────────────────────────────────────────────
   ONE EDITABLE DATA FILE.

   Everything sample-related lives here: the sample couple, the
   reasons, the milestones, the letter and the stage headings.
   Change the words in this file and the whole experience updates.
   ──────────────────────────────────────────────────────────────── */

export const brand = {
  name: 'AquiraCraft',
  email: 'aquiracraft@gmail.com',
  version: 'v1.0',
  built: '2026-12-26',
};

/* The sample couple shown in the preview, and the fallback content
   for the receiver flow. `d` is the anniversary date (YYYY-MM-DD);
   `y` is the number of years together (used when no date is set);
   `m` is the letter — one line per line break. */
export const samplePayload = {
  a: 'Aarav',
  b: 'Meera',
  d: '2019-02-14',
  y: 7,
  m: [
    'My Meera,',
    '',
    'Some people are met — and some are recognised.',
    'The first time you laughed at my terrible joke, I knew.',
    'Since then, every ordinary day has had a little gold in it.',
    '',
    'Thank you for choosing me on the easy days,',
    'and for staying on the hard ones.',
    'Here is to every year after this one.',
  ].join('\n'),
};

/* "Reasons I would choose you again" — revealed one tap at a time. */
export const reasons = [
  'Because you laugh first at your own jokes.',
  'Because you turn ordinary evenings into something worth remembering.',
  'Because you listen like it matters.',
  'Because you make me want to be gentler.',
  'Because even your silences feel like home.',
  'Because you choose me back, every single day.',
];

/* "The years that made us" — up to 5 milestones, each with a
   photo frame. The frames are art-directed gradient glass art
   (no photo upload, no storage). The year label is filled in from
   the anniversary date. */
export const milestones = [
  { title: 'The beginning', caption: 'The day everything started.' },
  { title: 'The first adventure', caption: 'Somewhere new, with you.' },
  { title: 'The quiet Sundays', caption: 'Nothing to do, nowhere to be.' },
  { title: 'The storms we weathered', caption: 'We came out holding on tighter.' },
  { title: 'This year, and the next', caption: 'Still choosing you.' },
];

/* Interface copy — headings and short lines shown around the journey. */
export const copy = {
  landing: {
    eyebrow: 'AquiraCraft · Anniversary Experience',
    titleLine1: 'Every year,',
    titleLine2: 'I choose you.',
    sub: 'A private, cinematic anniversary experience — sealed with your initials, written in gold, and sent as one link.',
    ctaSample: 'See the sample experience',
    ctaCreate: 'Create our link',
    note: 'No account. No sign-up. The link carries everything.',
  },
  stages: {
    since: 'Since',
    sparksKicker: 'A love story',
    sparksSub: 'Written in gold, from the very first day.',
    milestonesKicker: 'Our years',
    milestonesTitle: 'The years that made us',
    reasonsKicker: 'Reasons',
    reasonsTitle: 'Reasons I would choose you again',
    reasonsHint: 'Tap a card to reveal',
    reasonsRevealAll: 'Reveal all',
    reasonsHideAll: 'Hide all',
    letterKicker: 'A letter',
    letterTitle: 'From me, to you',
    ringsCaption: 'Two rings. One promise.',
    finaleLine: 'Every year, I choose you',
    finaleSub: 'Happy anniversary, {a} & {b}.',
    replay: 'Replay the journey',
    createOwn: 'Create your own',
    craftedBy: 'Crafted by AquiraCraft',
  },
  seal: {
    kicker: 'A letter, sealed for you',
    hint: 'Tap the seal to open',
    opening: 'Opening…',
  },
  creator: {
    title: 'Create our link',
    sub: 'Two names, one date, a short letter. That is all it takes.',
    nameALabel: 'First name',
    nameBLabel: 'Second name',
    dateLabel: 'Anniversary date',
    yearsLabel: 'Years together',
    manualToggle: 'Enter years manually instead',
    messageLabel: 'Your message',
    messageHint: 'Each line break becomes a line in the letter.',
    submit: 'Create our link',
    createdTitle: 'Your link is ready',
    copy: 'Copy link',
    copied: 'Copied',
    whatsapp: 'Share on WhatsApp',
    open: 'Open the experience',
    another: 'Create another',
    whatsappText: 'A little something for you: ',
  },
};
