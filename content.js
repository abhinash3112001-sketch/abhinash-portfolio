/* =====================================================================
   ✏️  EDIT YOUR PORTFOLIO HERE — this is the only file you need to touch.
   ---------------------------------------------------------------------
   Rules (that's all the "coding" there is):
   • Text goes inside 'single quotes'. If your text has an apostrophe,
     write it as \'  (example: 'Simon\'s Burger').
   • Every item ends with a comma.
   • Put *stars* around words you want in italics.
   • Images live in the "images" folder. Write their names like
     'images/my-picture.jpg'. Keep them under ~500 KB each.
   • To ADD a project: copy one { ... }, block in "projects",
     paste it below, and change the words.
   • To HIDE a project without deleting it: set  hidden: true,
   ===================================================================== */

window.SITE = {

  /* ---------- About you ---------- */
  name: 'abhinash',
  fullName: 'Abhinash A.S.',
  role: 'graphic designer',
  location: 'Bengaluru, India',
  email: 'abhinashas101@gmail.com',
  phone: '+91 79941 26121',
  showPhone: false,            // change to true to show your phone number

  /* ---------- Top of the page ---------- */
  hero: {
    line1: 'i design brands',
    line2: 'people',
    // These phrases take turns in the blue "selected" box:
    rotating: ['stop scrolling for', 'remember', 'pick off the shelf', 'come back to'],
    sub: 'And *this* is where that begins.',
    // Your about-me paragraph, shown under the line above:
    intro: 'I\'m a graphic designer in Bengaluru working across branding, packaging and social media, most recently on Flipkart\'s Big Billion Days. I studied design at IIITDM Jabalpur (2020–2024) and have spent the years since making things that have to work in a feed, on a shelf and in a product catalogue. I like a brief with a problem in it.',
    // Your photo on the right (a cut-out PNG/WebP with a see-through background works best):
    photo: 'images/abhinash.webp',
  },

  /* ---------- Links ---------- */
  links: [
    { label: 'Behance',   url: 'https://www.behance.net/abhinashas' },
    { label: 'LinkedIn',  url: 'https://www.linkedin.com/in/abhinash-a-s-6009a41ba/' },
    { label: 'Instagram', url: 'https://www.instagram.com/_i6_turbo' },
    { label: 'Résumé',    url: 'https://drive.google.com/file/d/1d0cwepWQnXyvZjlMWwomY-LgtRu82k_S/view' },
  ],

  /* ---------- Scrolling strip of places you worked ---------- */
  clients: ['Flipkart', 'Zepto', 'Brandstudio', 'Azira', 'Brandshark', 'Minus Zero Robotics'],

  /* ---------- Projects ----------
     id:       short name with no spaces (used in the web address)
     category: one of the filter names below
     size:     '' (normal), 'wide' or 'tall' — how big the card is
     cover:    the picture on the card
     images:   pictures shown when someone opens the project
               (for a video, write { img: 'images/x.jpg', video: 'link', label: 'Name' })
     links:    optional buttons (PDFs, videos on Drive, Behance…)        */
  filters: ['All', 'Ad banners', 'Branding', 'Packaging', 'Social', '3D & Motion', 'Web', 'Illustration', 'Photography'],

  projects: [
    {
      id: 'flipkart',
      glass: ['#ef6a1b', '#ffb27a', '#fff4ec', '#3d1a06'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Flipkart',
      category: 'Ad banners',
      type: 'Ad banners · festive sales 2026',
      year: '2026',
      size: 'full',
      cover: 'images/fk-03.jpg',
      coverPos: 'center',
      text: 'Ad banners designed on contract at Flipkart for brands advertising during the 2026 festive sales, including Big Billion Days and Big Bang Diwali. Brands include Ray-Ban Meta, Lakmé, vivo, Godrej, Plum, Maggi, Noise and Scapia, across hero banners, cards and strips in many sizes.',
      tools: 'Figma, Photoshop',
      layout: 'masonry',
      images: [
        'images/fk-01.jpg',
        'images/fk-03.jpg',
        'images/fk-04.jpg',
        'images/fk-05.jpg',
        'images/fk-06.jpg',
        'images/fk-07.jpg',
        'images/fk-08.jpg',
        'images/fk-09.jpg',
        'images/fk-10.jpg',
        'images/fk-11.jpg',
        'images/fk-12.jpg',
        'images/fk-20.jpg',
        'images/fk-21.jpg',
        'images/fk-22.jpg',
        'images/fk-23.jpg',
        'images/fk-27.jpg',
        'images/fk-30.jpg',
        'images/fk-02.jpg',
        'images/fk-14.jpg',
        'images/fk-15.jpg',
        'images/fk-16.jpg',
        'images/fk-17.jpg',
        'images/fk-18.jpg',
        'images/fk-19.jpg',
        'images/fk-25.jpg',
        'images/fk-26.jpg',
        'images/fk-13.jpg',
        'images/fk-24.jpg',
        'images/fk-28.jpg',
        'images/fk-29.jpg',
        'images/fk-31.jpg',
      ],
      links: [],
    },
    {
      id: 'highlander',
      glass: ['#2b3a4a', '#9fb3c8', '#eef1f5', '#111b25'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Highlander',
      category: '3D & Motion',
      type: '3D CGI videos',
      year: '2023',
      size: 'tall',
      cover: 'images/hl-4.jpg',
      text: 'CGI moments blended into real footage: a helicopter drop, a giant notification, a store shopping bag and a banner transition.',
      tools: 'Blender, After Effects, Premiere Pro',
      // Video thumbnails: each one plays the video on Google Drive when clicked.
      images: [
        { img: 'images/hl-2.jpg', video: 'https://drive.google.com/file/d/1TLPJmNNp_R-XZnEVNdJ2qtuZn35u9RQO/view', label: 'Helicopter' },
        { img: 'images/hl-3.jpg', video: 'https://drive.google.com/file/d/1BqF70_lRqqd6NfbOPGD4H6-ttYjZhT63/view', label: 'Notification' },
        { img: 'images/hl-4.jpg', video: 'https://drive.google.com/file/d/1fm3_BUYIm2RBTBFsfYHbHc8l79WrObtl/view', label: 'Shopping bag' },
        { img: 'images/hl-1.jpg', video: 'https://drive.google.com/file/d/1x7VlboctXjRElBpS5jdlxA8n0wCAUR7o/view', label: 'Banner transition' },
      ],
      links: [],
    },
    {
      id: 'vishudh',
      glass: ['#8c1d2c', '#e7a74a', '#f8ece6', '#3a0c13'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Vishudh',
      category: 'Social',
      type: 'Social media creatives',
      year: '2025',
      size: 'tall',
      cover: 'images/vishudh-4.jpg',
      text: 'Campaign and festive posts for an ethnic-wear label: collection launches, Diwali, Dhanteras and Bhai Dooj greetings, and "Spotted in Vishudh" customer features, each with its own name, colour and type.',
      tools: 'Photoshop, Illustrator',
      layout: 'feed',   // shows pictures 3-across like an Instagram grid
      images: [
        'images/vishudh-4.jpg',
        'images/vishudh-2.jpg',
        'images/vishudh-5.jpg',
        'images/vishudh-11.jpg',
        'images/vishudh-12.jpg',
        'images/vishudh-7.jpg',
        'images/vishudh-8.jpg',
        'images/vishudh-9.jpg',
        'images/vishudh-13.jpg',
        'images/vishudh-15.jpg',
        'images/vishudh-16.jpg',
        'images/vishudh-17.jpg',
        'images/vishudh-18.jpg',
        'images/vishudh-6.jpg',
        'images/vishudh-10.jpg',
        'images/vishudh-14.jpg',
        'images/vishudh-3.jpg',
      ],
      links: [],
    },
    {
      id: 'product-packaging',
      glass: ['#f06292', '#ffc1d3', '#fff0f4', '#5a1630'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Product-Packaging Design',
      category: 'Packaging',
      type: 'Packaging design',
      year: '',
      size: 'tall',
      cover: 'images/skin-2.jpg',
      text: 'Packaging systems and product mockups.',
      tools: 'Illustrator, Photoshop',
      // Each item below shows as a thumbnail; its 'cover' is the thumbnail picture.
      sections: [
        {
          id: 'skin-mumma',
          title: 'Skin Mumma',
          category: 'Packaging',
          type: 'Packaging design',
          year: '2024',
          size: 'tall',
          cover: 'images/skin-4.jpg',   // thumbnail inside Product-Packaging Design
          text: 'Packaging for a skincare range: serums, shampoo, moisturiser and hair care, held together by one soft pink system and shown in product mockups.',
          tools: 'Illustrator, Photoshop',
          images: ['images/skin-4.jpg', 'images/skin-1.jpg', 'images/skin-2.jpg', 'images/skin-3.jpg', 'images/skin-5.jpg', 'images/skin-6.jpg'],
          links: [],
        },
      ],
      images: [],
      links: [],
    },
    {
      id: 'brand-design',
      glass: ['#c9962b', '#2a2118', '#f6eedc', '#2a2118'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Brand Design',
      category: 'Branding',
      type: 'Logos & brand identities',
      year: '',
      size: 'wide',
      cover: 'images/sutra-3.jpg',
      coverPos: 'center',
      text: 'Logos, identities, brandbooks and stationery for six brands.',
      tools: 'Illustrator, Photoshop',
      // Each brand below shows as a thumbnail; its 'cover' is the thumbnail picture.
      sections: [
        {
          id: 'sutra',
          title: '64 Sutra',
          category: 'Branding',
          type: 'Logo & identity',
          year: '2023',
          size: 'wide',
          cover: 'images/sutra-3.jpg',
          text: 'An ornate gold emblem and wordmark for 64 Sutra, explored as a flat mark, a Devanagari-inspired lockup and 3D gold renders.',
          tools: 'Illustrator, Photoshop, Blender',
          images: ['images/sutra-1.jpg', 'images/sutra-2.jpg', 'images/sutra-3.jpg', 'images/sutra-4.jpg'],
          links: [],
        },
        {
          id: 'brushstrokes',
          title: 'Brushstrokes',
          category: 'Branding',
          type: 'Brandbook',
          year: '2023',
          size: '',
          cover: 'images/brush-logo.jpg',
          text: 'Brandbook and logo ideations for Brushstrokes.',
          tools: 'Illustrator',
          images: ['images/brush-logo.jpg', 'images/brush-1.jpg'],
          links: [
            { label: 'Brandbook (PDF)', url: 'https://drive.google.com/file/d/1i53PPQlECFY5tFIqTCRwV74L4L72jhTs/view' },
            { label: 'Logo ideations (PDF)', url: 'https://drive.google.com/file/d/1UMqAjgh1oz-TnisqPPM2O4RjhmGbLRcF/view' },
          ],
        },
        {
          id: 'simons',
          title: 'Simon\'s Burger',
          category: 'Branding',
          type: 'Logo design',
          year: '2023',
          size: 'wide',
          cover: 'images/simons-cover.jpg',
          text: 'A logo for a burger joint. I worked through pages of sketches before landing on one idea: the bottom bun doubles as a frying pan, a nod to the pan-fried patty. The mark went from pencil to flat colour to a bold outlined badge, paired with the *Butter Chicken* script and a palette of bun golds, melted-cheese yellow, lettuce green and ketchup red.',
          tools: 'Pencil & paper, Illustrator',
          layout: 'stack',   // one picture per row, full width
          images: [
            'images/simons-final.jpg',
            'images/simons-sketches.jpg',
            'images/simons-evolution.jpg',
            'images/simons-type.jpg',
            'images/simons-palette.jpg',
            'images/simons-board.jpg',
          ],
          links: [],
        },
        {
          id: 'jatieco',
          title: 'Jatieco',
          category: 'Branding',
          type: 'Brand identity & brandbook',
          year: '2023',
          size: '',
          cover: 'images/jatieco-1.jpg',
          text: 'A loud, colourful wordmark with the line “Bare the best”, built out into a full brandbook.',
          tools: 'Illustrator',
          images: ['images/jatieco-1.jpg', 'images/jatieco-2.jpg'],
          links: [{ label: 'Brandbook (PDF)', url: 'https://drive.google.com/file/d/1fl27sAwPhI3hWXhqPIzZ8asSqTQXpJ-C/view' }],
        },
        {
          id: 'dat',
          title: 'DAT Marketing Solution',
          category: 'Branding',
          type: 'Brand identity',
          year: '2023',
          size: 'wide',
          cover: 'images/dat-1.jpg',
          text: 'Full identity for DAT (Digital Arctic Tern), a digital marketing agency. I sketched pages of ideas around the letters before settling on a bold DAT wordmark with a folded cut inside the A, then tested it in several colour and type pairings. The palette pairs a strong red (#C60000) with three ocean blues (#007EA7, #003459, #00171F), and everything is set in the *Saira* family. The system carries across logo variations, business cards, envelopes and letterhead.',
          tools: 'Pencil & paper, Illustrator, Photoshop',
          layout: 'stack',   // one picture per row, full width
          images: [
            'images/dat-name.jpg',
            'images/dat-sketch.jpg',
            'images/dat-logos.jpg',
            'images/dat-palette.jpg',
            'images/dat-font.jpg',
            'images/dat-card-front.jpg',
            'images/dat-card-rear.jpg',
            'images/dat-1.jpg',
            'images/dat-2.jpg',
            'images/dat-3.jpg',
            'images/dat-4.jpg',
          ],
          links: [],
        },
        {
          id: 'glint',
          title: 'Glint Stories',
          category: 'Branding',
          type: 'Brand identity',
          year: '2023',
          size: '',
          cover: 'images/glint-1.jpg',
          text: 'Identity for a wedding photography studio. The mark is a flashing camera built from four ideas, one for each word of the name: a G for Glint, an S for Stories, a wedding ring for Wedding, and the camera shape itself for Photography. It carries onto cards, merch and the office wall.',
          tools: 'Illustrator, Photoshop',
          images: ['images/glint-1.jpg', 'images/glint-ideation.jpg', 'images/glint-2.jpg', 'images/glint-3.jpg', 'images/glint-4.jpg'],
          links: [],
        },
      ],
      images: [],
      links: [],
    },
    {
      id: 'minus-zero',
      glass: ['#2747ff', '#0b1240', '#e9eeff', '#0b1240'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Minus Zero Robotics',
      category: 'Social',
      type: 'Social media & event collateral',
      year: '2023',
      size: '',
      cover: 'images/mz-01.jpg',
      text: 'Internship work for an autonomous-mobility startup: social media creatives for their launch and road-safety campaigns, plus flags and valet tags for their event.',
      tools: 'Illustrator, Photoshop',
      images: [],
      links: [],
      sections: [
        {
          id: 'minus-social',
          title: 'Social media posts',
          category: 'Social',
          type: 'Instagram posts',
          cover: 'images/mz-07.jpg',
          text: 'A launch countdown, Z-Culture posts and a road-safety series on drunk driving, fatigue, speeding, distracted driving and pollution, drawn in an isometric neon style.',
          tools: 'Illustrator, Photoshop',
          layout: 'posts',   // 3 square posts in a row
          images: ['images/mz-01.jpg', 'images/mz-02.jpg', 'images/mz-03.jpg', 'images/mz-04.jpg', 'images/mz-05.jpg', 'images/mz-06.jpg', 'images/mz-07.jpg', 'images/mz-08.jpg', 'images/mz-09.jpg', 'images/mz-10.jpg', 'images/mz-11.jpg', 'images/mz-12.jpg', 'images/mz-13.jpg', 'images/mz-14.jpg', 'images/mz-15.jpg', 'images/mz-16.jpg', 'images/mz-17.jpg', 'images/mz-18.jpg'],
          links: [],
        },
        {
          id: 'minus-event',
          title: 'Event collateral',
          category: 'Social',
          type: 'Flags & valet tags',
          cover: 'images/flag-1.jpg',
          text: 'Beach flags and valet tickets for the Z-Day launch event.',
          tools: 'Illustrator',
          images: ['images/flag-1.jpg', 'images/flag-2.jpg'],
          links: [],
        },
      ],
    },
    {
      id: 'iv-homes',
      glass: ['#3d8bd4', '#8cc47a', '#ecf5fa', '#10324f'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'IV Homes',
      category: 'Web',
      type: 'Landing page',
      year: '2024',
      size: '',
      cover: 'images/ivhomes-1.jpg',
      text: 'A landing page design for a real-estate brand.',
      tools: 'Figma',
      images: ['images/ivhomes-1.jpg'],
      links: [{ label: 'Full page (PDF)', url: 'https://drive.google.com/file/d/19JDhpInUOET6c72R5wwpV_yOFocf454S/view' }],
    },
    {
      id: 'other-works',
      glass: ['#18c4c9', '#ff7a59', '#e9fafa', '#0b3b3c'],   // thumbnail colours: blob 1, blob 2, background, text
      title: 'Other Works',
      category: 'Illustration',
      type: 'Illustration & photography',
      year: '',
      size: '',
      cover: 'images/ill-10.jpg',
      coverPos: 'center',
      text: 'Personal work: digital illustration and automotive photography.',
      tools: '',
      // Each item below shows as a thumbnail; its 'cover' is the thumbnail picture.
      sections: [
        {
          id: 'illustration',
          title: 'Illustrations',
          category: 'Illustration',
          type: 'Digital art',
          year: '2021–23',
          size: '',
          cover: 'images/ill-10.jpg',
          text: 'Personal digital illustrations and drawings: stylised car art (AE86, Supra, Skyline and retro cruisers), a rider on a Royal Enfield, a Procreate portrait and pencil-style product and car sketches.',
          tools: 'Procreate, Photoshop',
          layout: 'masonry',
          images: ['images/ill-10.jpg', 'images/ill-04.jpg', 'images/ill-07.jpg', 'images/ill-08.jpg', 'images/ill-12.jpg', 'images/ill-11.jpg', 'images/ill-05.jpg', 'images/ill-06.jpg', 'images/ill-09.jpg', 'images/ill-01.jpg', 'images/ill-02.jpg', 'images/ill-03.jpg'],
          links: [],
        },
        {
          id: 'photography',
          title: 'Automotive',
          category: 'Photography',
          type: 'Photography',
          year: '2024–25',
          size: '',
          cover: 'images/photo-4.jpg',
          text: 'Cars and bikes, shot and edited.',
          tools: 'Camera, Lightroom, Photoshop',
          layout: 'masonry',   // shows pictures in uneven columns, keeping their full shape
          images: ['images/photo-4.jpg', 'images/photo-3.jpg', 'images/photo-5.jpg', 'images/photo-6.jpg', 'images/photo-1.jpg', 'images/photo-2.jpg'],
          links: [],
        },
      ],
      images: [],
      links: [],
    },
    {
      id: '3d-modeling',
      glass: ['#b3242c', '#7a7f87', '#f1f1f1', '#2a1213'],   // thumbnail colours: blob 1, blob 2, background, text
      title: '3D Modeling',
      category: '3D & Motion',
      type: '3D models & scenes',
      year: '',
      size: '',
      cover: 'images/pf-w3d-24.jpg',
      coverPos: 'center',    // which part of the cover picture to show: 'top' or 'center'
      text: 'Vehicles and interior scenes modelled and rendered in 3D.',
      tools: '',
      // Sub-sections shown one after another inside this project.
      // These pictures load from Google Drive: keep those files shared as "Anyone with the link".
      sections: [
        {
          title: 'Semi truck',
          cover: 'images/pf-w3d-24.jpg',   // thumbnail shown on the 3D Modeling page
          text: 'A long-nose American semi truck, modelled and shown in clay, wireframe and red-paint renders.',
          layout: 'masonry',
          images: [
            'images/pf-w3d-24.jpg',
            'images/pf-w3d-18.jpg',
            'images/pf-w3d-20.jpg',
            'images/pf-w3d-22.jpg',
            'images/pf-w3d-25.jpg',
            'images/pf-w3d-19.jpg',
            'images/pf-w3d-21.jpg',
            'images/pf-w3d-23.jpg',
            'images/pf-w3d-17.jpg',
          ],
        },
        {
          title: 'AE86',
          cover: 'images/pf-w3d-26.jpg',   // thumbnail shown on the 3D Modeling page
          text: 'A Toyota AE86 modelled and rendered in a studio setup.',
          layout: 'masonry',
          images: [
            'images/pf-w3d-3.jpg',
            'images/pf-w3d-26.jpg',
            'images/pf-w3d-27.jpg',
            'images/pf-w3d-28.jpg',
            'images/pf-w3d-29.jpg',
          ],
        },
        {
          title: 'Showroom & interiors',
          cover: 'images/pf-w3d-12.jpg',   // thumbnail shown on the 3D Modeling page
          text: 'Architectural scenes: a car showroom, a living room with a TV unit, and a hexagon storage wall.',
          layout: 'masonry',
          images: [
            'images/pf-w3d-14.jpg',
            'images/pf-w3d-12.jpg',
            'images/pf-w3d-13.jpg',
            'images/pf-w3d-15.jpg',
            'images/pf-w3d-16.jpg',
            'images/pf-w3d-11.jpg',
          ],
        },
      ],
      images: [],
      links: [],
    },
  ],


  /* ---------- About ---------- */
  // (Your about-me paragraph is now 'intro', near the top of this file.)
  skills: ['Graphic design', 'Branding', 'Packaging design', 'Visual design', 'Typography', 'Illustration', 'UI design', 'Video editing'],
  // Shown as "Familiar tools":
  tools: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Blender', 'Rhino 3D'],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    { when: 'Sep – Nov 2026', role: 'Graphic Designer (contract)', org: 'Flipkart', note: 'Big Billion Days' },
    { when: 'Mar – Dec 2025', role: 'Catalogue Designer II', org: 'Zepto', note: 'Catalogue team' },
    { when: 'Jul – Dec 2024', role: 'Junior Graphic Designer', org: 'Brandstudio', note: 'Social media team' },
    { when: 'Apr – Jun 2024', role: 'Graphic Design Intern', org: 'Azira', note: 'Creative design team' },
    { when: 'Nov 2023 – Feb 2024', role: 'Graphic Design Intern', org: 'Brandshark', note: 'Creative & marketing' },
    { when: 'May – Jul 2023', role: 'Graphic Design Intern', org: 'Minus Zero Robotics', note: 'Creative & marketing' },
    { when: '2020 – 2024', role: 'Bachelor of Design', org: 'IIITDM Jabalpur', note: 'Education' },
  ],

};
