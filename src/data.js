export const officialWebsite = 'https://innerhealtherapy.com/';
export const officialInstagram = 'https://www.instagram.com/innerhealtherapy/';
export const googleMapsUrl = 'https://maps.app.goo.gl/UkuPF1GKgCx97nq98';
export const googleReviewsUrl = googleMapsUrl;
export const officialBooking = 'https://www.bookings.tealfeed.com/innerhealtherapy';
export const whatsappUrl = 'https://wa.me/917396435552?text=Hi%20Innerheal%20Therapy%2C%20I%E2%80%99d%20like%20to%20ask%20about%20getting%20started.';
export const siteOrigin = 'https://innerheal-usgqcpk4.manus.space';

export const clinicContent = {
  services: [
    { id: 'individual', name: 'Individual therapy', category: 'One-to-one', description: 'A one-to-one space to explore what feels difficult, understand what you need, and take your next steps at a pace that feels manageable.', source: 'Innerheal Therapy official website' },
    { id: 'couples', name: 'Couples therapy', category: 'Relationships', description: 'A place for partners to talk through what is happening, hear one another more clearly, and explore a more connected way forward.', source: 'Innerheal Therapy official website' },
    { id: 'group', name: 'Group sessions', category: 'Community', description: 'Shared emotional-wellbeing spaces centred on stress relief, emotional regulation, and support in community.', source: 'Innerheal Therapy official website' },
    { id: 'sound', name: 'Sound healing', category: 'Rest & reconnect', description: 'A sound-led wellbeing experience using vibration and singing bowls. It is a complementary experience, not a replacement for therapy or medical care.', source: 'Innerheal Therapy official website' },
    { id: 'eap', name: 'Employee assistance', category: 'Workplace wellbeing', description: 'Workplace support around stress, burnout, work-life balance, and emotional wellbeing.', source: 'Innerheal Therapy official website' },
    { id: 'schools', name: 'School counselling', category: 'For schools', description: 'Counselling support for schools, with attention to students’ emotional and behavioural wellbeing.', source: 'Innerheal Therapy official website' }
  ],
  therapists: [
    { name: 'Priyanka Jain', role: 'Trauma-informed psychologist · Co-founder', image: 'https://cdn.tealfeed.com/website-builder/1752232429502.jpeg', source: 'Role and portrait published by Innerheal Therapy' },
    { name: 'Neha Agarwal', role: 'Psychologist & sound healer · Co-founder', image: 'https://cdn.tealfeed.com/website-builder/1751910444666.jpeg', source: 'Role and portrait published by Innerheal Therapy' }
  ],
  testimonials: [
    { id: 'g-review-1', quote: 'Wholesome place and the most amazing, helpful and kind people to guide.', attribution: 'Google reviewer', source: 'Google Maps' },
    { id: 'g-review-2', quote: 'A must do experience if you’re in Hyderabad.', attribution: 'Google reviewer', source: 'Google Maps' }
  ],
  faqs: [
    { q: 'What support can I find at Innerheal Therapy?', a: 'Choose from individual therapy, couples therapy, group sessions, sound healing, employee-assistance support, and school counselling. Ask the team about the option that best matches what you are looking for.' },
    { q: 'Can I attend therapy online?', a: 'Yes. Online and in-person therapy options are available. Contact Innerheal to ask about current availability and the format that suits you.' },
    { q: 'Where is Innerheal Therapy Centre?', a: 'The centre is listed at 1A, No. 8-2-350/13A/3D, Plot No. 37, Road No. 3, near KORA, Banjara Hills, Hyderabad, Telangana 500082. Open the live Google Maps pin for directions.' },
    { q: 'How do I book a conversation?', a: 'Use the online booking link or message the centre on WhatsApp. A custom Google Form can be connected here once its URL is supplied.' },
    { q: 'What are the session fees and length?', a: 'Fees and session lengths are not published here. Contact the team before booking to ask about current options and pricing.' },
    { q: 'Is sound healing a substitute for therapy?', a: 'No. Sound healing is presented here as a complementary wellbeing experience, not a substitute for psychotherapy, medical care, or crisis support.' }
  ],
  contact: {
    bookingUrl: officialBooking,
    googleFormUrl: '',
    phone: '+91 73964 35552',
    email: '',
    instagram: officialInstagram,
    whatsappUrl,
    address: '1A, No. 8-2-350/13A/3D, Plot No. 37, Road No. 3, near KORA, Banjara Hills, Hyderabad, Telangana 500082',
    mapUrl: googleMapsUrl
  },
  hours: {
    label: 'Google Maps listing · hours may differ',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => ({ day, hours: '11:00 am–6:00 pm', source: 'Google Maps listing' }))
  },
  gallery: [
    { id: 'maps-room', src: '/images/google-maps-business-photo.jpg', alt: 'Innerheal Therapy Centre room with floor mats, cushions, singing bowls and a quiet seating area.', source: 'Photo posted by InnerHeal Therapy Centre on Google Maps, October 2026; image captured July 2026.' },
    { id: 'clinic-room', src: '/images/therapy-room.jpg', alt: 'Therapy room shown on the Innerheal Therapy Justdial listing.', source: 'Justdial business listing photograph.' },
    { id: 'clinic-interior', src: '/images/clinic-interior.jpeg', alt: 'Clinic interior from the Innerheal Therapy Justdial listing.', source: 'Justdial business listing photograph.' }
  ],
  listing: { rating: '4.9', count: '33', checked: '22 November 2026', source: 'Google Maps supplied profile' }
};

export const instagramMoments = [
  {
    id: 'retreat-day-three', type: 'reel', title: 'A slower way to reconnect', date: '21 November 2026',
    caption: 'Mindful moments, creativity and meaningful connections from the final day of an Innerheal retreat.',
    href: 'https://www.instagram.com/reel/DgAagaqSLcr/', embed: 'https://www.instagram.com/reel/DgAagaqSLcr/embed'
  },
  {
    id: 'retreat-day-two', type: 'reel', title: 'Making room for connection', date: '11 November 2026',
    caption: 'A retreat day centred on emotions, courage and meaningful connection.',
    href: 'https://www.instagram.com/reel/DfmzcvSOJBt/', embed: 'https://www.instagram.com/reel/DfmzcvSOJBt/embed'
  },
  {
    id: 'grief-post', type: 'post', title: 'A gentle note on grief', date: '26 October 2026',
    caption: 'Some losses change how we carry love. A reminder that emotions deserve space.',
    href: 'https://www.instagram.com/p/De9qP26te8k/', embed: 'https://www.instagram.com/p/De9qP26te8k/embed'
  }
];

export const journalPosts = [
  {
    slug: 'first-therapy-session-hyderabad',
    seoTitle: 'First Therapy Session in Hyderabad | Innerheal',
    title: 'Your first therapy session in Hyderabad: what to expect',
    eyebrow: 'Starting therapy',
    excerpt: 'You do not need a perfect explanation or a plan. Here is a practical way to prepare for a first conversation with a therapist.',
    datePublished: '2026-11-22',
    readTime: '5 min read',
    sections: [
      { heading: 'You can arrive without the right words', paragraphs: [
        'People often look for therapy while carrying a question they cannot quite phrase. That is a valid place to begin. You do not need to rehearse a story, prove that something is “bad enough”, or decide what the answer should be before you reach out.',
        'For a first conversation, it may help to notice what has brought you here now. You might talk about a recent change, a pattern you want to understand, or a feeling that has become difficult to carry. It is also fine to say, “I am not sure where to start.”'
      ]},
      { heading: 'Questions you are allowed to ask', paragraphs: [
        'A first meeting is a chance to understand the working relationship as well as share what you need. Ask about the therapist’s approach, their relevant qualifications and experience, session length, fees, cancellation terms, privacy, and what happens after the first appointment. You can ask how progress is discussed and how you will know whether the fit feels right.',
        'Good questions make the decision more informed. You do not have to commit to ongoing sessions simply because you attended one conversation.'
      ]},
      { heading: 'Choosing a format in Hyderabad', paragraphs: [
        'Innerheal Therapy Centre is in Banjara Hills, Hyderabad, and offers in-person and online therapy options. The right format depends on your access, preferences, and what is currently available. Ask the team about the visit location, online arrangements, schedule, and fees before you book.',
        'A useful first step is to write down two or three things you hope a therapist will understand about your situation. You can bring the list, leave it in your notes, or simply use it to organise your thoughts.'
      ]},
      { heading: 'A first session is a beginning, not a test', paragraphs: [
        'You are not being graded on how clearly you speak or how quickly you make sense of things. Notice how you feel in the conversation, whether your questions are welcomed, and whether the practical details are clear. If the fit is not right, it is reasonable to discuss that and consider other options.',
        'This article is general information, not a diagnosis or substitute for professional care. For immediate danger or a crisis, contact local emergency services or an appropriate crisis service.'
      ]}
    ]
  },
  {
    slug: 'couples-therapy-hyderabad-conversation',
    seoTitle: 'Couples Therapy in Hyderabad | Innerheal',
    title: 'Couples therapy in Hyderabad: how to begin the conversation',
    eyebrow: 'Relationships',
    excerpt: 'A clear, low-pressure guide to discussing couples therapy, choosing a starting point, and asking practical questions together.',
    datePublished: '2026-11-22',
    readTime: '5 min read',
    sections: [
      { heading: 'You do not need to wait for a breaking point', paragraphs: [
        'Some partners seek support when arguments repeat. Others want help talking through a transition, rebuilding trust, or feeling close again. There is no single threshold a relationship must cross before a conversation with a therapist can be useful.',
        'The first step can be as simple as naming what each person hopes might change. Keep the invitation specific and non-blaming: “I would like us to find a better way to talk about this” opens a different door from “You are the problem.”'
      ]},
      { heading: 'Set a shared purpose', paragraphs: [
        'Before booking, each partner can write down one concern and one hope. You might want to communicate with less defensiveness, understand a recurring disagreement, or make a thoughtful decision together. Your goals may differ; learning what each person values is part of the conversation.',
        'Couples therapy is not a courtroom and there is no promise that it will save a relationship or produce one particular outcome. It is a space to examine patterns with a trained professional and decide what support is appropriate.'
      ]},
      { heading: 'Ask about fit and practical details', paragraphs: [
        'Ask how the therapist structures couples work, what happens if one partner feels uncomfortable, how privacy is handled, and whether there are separate conversations. Discuss fees, session length, availability, and the format before making a decision.',
        'Innerheal lists couples therapy and has a centre in Banjara Hills, Hyderabad. Ask the team about current appointment availability and whether online or in-person sessions are available for your situation.'
      ]},
      { heading: 'If you are not sure both people are ready', paragraphs: [
        'A calm first conversation about support can be enough. You can share what feels daunting, ask what each person would need to feel heard, and agree on a small next step. If there are safety concerns, intimidation, or fear of speaking honestly, seek individual professional guidance before arranging a joint conversation.',
        'This article is general information, not relationship or mental-health treatment. Choose support that feels safe and appropriate for everyone involved.'
      ]}
    ]
  },
  {
    slug: 'sound-healing-hyderabad-what-to-know',
    seoTitle: 'Sound Healing in Hyderabad | Innerheal',
    title: 'Sound healing in Hyderabad: what the experience can involve',
    eyebrow: 'Sound & wellbeing',
    excerpt: 'A grounded introduction to sound-led wellbeing experiences, with practical questions to ask before attending.',
    datePublished: '2026-11-22',
    readTime: '4 min read',
    sections: [
      { heading: 'A sound-led pause', paragraphs: [
        'Sound healing is often used to describe a guided or self-directed wellbeing experience built around listening, stillness, and instruments such as singing bowls. At Innerheal, sound healing is listed among the clinic’s offerings alongside therapy and group work.',
        'People may experience the same session differently. Some find a quiet period restorative; others may prefer a different form of support. There is no need to assume a particular result before you attend.'
      ]},
      { heading: 'Ask about the session before you go', paragraphs: [
        'The format can vary, so ask how the session is run, what instruments are used, how long it lasts, whether you sit or lie down, what it costs, and what to bring. If sound, silence, or lying down can feel uncomfortable for you, ask about alternatives or whether you may pause or leave.',
        'Innerheal Therapy Centre is located in Banjara Hills, Hyderabad. Contact the team for current session dates, practical arrangements, and fees; those details are not published here as confirmed.'
      ]},
      { heading: 'Keep expectations grounded', paragraphs: [
        'Treat sound healing as a complementary wellbeing experience. It is not psychotherapy, a medical treatment, or a substitute for care from a qualified health professional. If you are looking for help with a mental-health concern, ask about therapy options directly and discuss the kind of support that fits your needs.',
        'The most useful session is one that respects your preferences, accessibility needs, and boundaries. You can ask questions before deciding whether to attend.'
      ]},
      { heading: 'Where to begin', paragraphs: [
        'Start by telling the team what you hope to learn about the experience. Ask for clear information on format and cost, and choose a setting in which you can communicate your needs. You do not have to treat one wellbeing activity as the right answer for everyone.',
        'This article is general information. For a clinical concern, contact a qualified mental-health or medical professional.'
      ]}
    ]
  }
];

// Demo edits persist only in the current browser. No server, login or cross-device storage is configured.
const STORAGE_KEY = 'innerheal-site-content-v2';
export const contentStore = {
  async load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...structuredClone(clinicContent), ...JSON.parse(raw) } : structuredClone(clinicContent);
    } catch {
      return structuredClone(clinicContent);
    }
  },
  async save(content) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    return content;
  },
  async reset() {
    localStorage.removeItem(STORAGE_KEY);
    return structuredClone(clinicContent);
  }
};
