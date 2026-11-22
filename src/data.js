const officialBooking = 'https://www.bookings.tealfeed.com/innerhealtherapy';
export const officialWebsite = 'https://innerhealtherapy.com/';
export const officialInstagram = 'https://www.instagram.com/innerhealtherapy/';
export const mapsFilmNagar = 'https://maps.app.goo.gl/EY1U6cniyGkidYsx8';
export const clinicContent = {
  services: [
    { id:'individual', name:'Individual therapy', category:'One-to-one', description:'A space to explore your inner world and build emotional clarity, resilience, and healing — at your pace.', source:'Official website', status:'verified' },
    { id:'couples', name:'Couples therapy', category:'Relationships', description:'Support to deepen connection, navigate conflict, or rebuild trust — together.', source:'Official website', status:'verified' },
    { id:'group', name:'Group sessions', category:'Community', description:'Community healing spaces focused on stress relief, emotional regulation, and shared support.', source:'Official website', status:'verified' },
    { id:'sound', name:'Sound healing', category:'Rest & reconnect', description:'A meditative experience using sound and vibration, including singing bowls.', source:'Official website', status:'verified' },
    { id:'eap', name:'Employee assistance', category:'Workplace wellbeing', description:'The clinic lists confidential support for employees around stress, burnout, work-life balance, and emotional wellbeing.', source:'Official website', status:'verified' },
    { id:'schools', name:'School counselling', category:'For schools', description:'The clinic lists in-school emotional and behavioural support for students.', source:'Official website', status:'verified' }
  ],
  therapists:[
    {name:'Priyanka Jain', role:'Trauma-informed psychologist · Co-founder', image:'https://cdn.tealfeed.com/website-builder/1752232429502.jpeg', source:'Official website'},
    {name:'Neha Agarwal', role:'Psychologist & sound healer · Co-founder', image:'https://cdn.tealfeed.com/website-builder/1751910444666.jpeg', source:'Official website'}
  ],
  testimonials:[
    {id:'t1', quote:'Wholesome place and the most amazing, helpful and kind people to guide.', attribution:'Google Maps review', source:'Google Maps', status:'verified'},
    {id:'t2', quote:'Her genuine and practical approach made me feel like I wasn’t just a client but someone truly supported on a deeper level.', attribution:'Chartered accountant · published anonymously on the clinic website', source:'Official website', status:'verified'},
    {id:'t3', quote:'She listens with empathy, respects your pace, and never rushes healing.', attribution:'Homemaker and mother · published anonymously on the clinic website', source:'Official website', status:'verified'}
  ],
  faqs:[
    {q:'Do I need a diagnosis to begin therapy?',a:'The clinic’s website says no diagnosis is needed to begin.'},
    {q:'Do you offer online and in-person sessions?',a:'The clinic’s website says it offers both online therapy and in-person sessions.'},
    {q:'Where is the clinic located?',a:'The official website and supplied Google Maps profile list Banjara Hills. The Justdial listing you referenced shows a different Film Nagar address, so confirm the current visit address before travelling.'},
    {q:'How much do sessions cost, and how long are they?',a:'Fees and session lengths were not confirmed in the reviewed sources. Please ask the clinic when booking.'}
  ],
  contact:{bookingUrl:officialBooking,phone:'+91 73964 35552',email:'',instagram:officialInstagram, addressOfficial:'1A, No. 8-2-350/13A/3D, Plot No. 37, Road No. 3, near KORA, Banjara Hills, Hyderabad, Telangana 500082 (Google Maps)', addressListing:'3rd Floor, No. 1, APHB Colony, above Churrolto, Film Nagar, Hyderabad–500096, Telangana (Justdial)', addressStatus:'Google Maps and official site list Banjara Hills; Justdial lists Film Nagar. Confirm before visiting.', mapUrl:mapsFilmNagar},
  hours:{label:'Google Maps listing — hours may differ', days:[{day:'Monday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Tuesday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Wednesday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Thursday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Friday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Saturday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'},{day:'Sunday',hours:'11:00 am–6:00 pm',source:'Google Maps; hours might differ'}]},
  gallery:[{id:'g1',src:'/images/therapy-room.jpg',alt:'Therapy-room interior from the clinic’s Justdial photo listing',source:'Justdial listing photo',status:'verified'},{id:'g2',src:'/images/clinic-interior.jpeg',alt:'Innerheal Therapy exterior signage and hallway from the clinic’s Justdial photo listing',source:'Justdial listing photo',status:'verified'}],
  listing:{rating:'4.9',count:'33 reviews',source:'Google Maps supplied profile at time of review. Justdial displayed 4.8/33; search snippets elsewhere showed 4.9/34, so the Justdial rating and count are inconsistent.'}
};

// Replace this adapter with API/database calls later without changing the UI.
const STORAGE_KEY='innerheal-site-content-v1';
export const contentStore={
  async load(){ try{ const raw=localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):structuredClone(clinicContent); }catch{return structuredClone(clinicContent);} },
  async save(content){ localStorage.setItem(STORAGE_KEY,JSON.stringify(content)); return content; },
  async reset(){ localStorage.removeItem(STORAGE_KEY); return structuredClone(clinicContent); }
};
