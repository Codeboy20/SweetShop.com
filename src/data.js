const asset = (file) => `/images/${file}`;

export const shopInfo = {
  name: 'Mithaas Mahal',
  tagline: 'Fresh Mithai, Dil Se Banayi Hui',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@mithaasmahal.in',
  address: 'Near Kirti Stambh, Mandvi Road, Vadodara, Gujarat 390001',
  timings: 'Daily 8:30 AM - 10:00 PM',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Sweets', href: '/menu' },
  { label: 'Special Orders', href: '/special-orders' },
  { label: 'Offers', href: '/offers' },
  { label: 'Contact', href: '/contact' },
];

export const featuredSweets = [
  {
    name: 'Kesar Ladoo',
    note: 'Soft bite, desi ghee ka pyaar aur saffron ki halka si khushboo.',
    image: asset('sweet-ladoo-platter.jpg'),
  },
  {
    name: 'Kaju Katli',
    note: 'Patli, rich aur bilkul shaadi-special wali finish.',
    image: asset('sweet-kaju-katli.jpg'),
  },
  {
    name: 'Garam Jalebi',
    note: 'Crispy spiral jo rabdi ke saath aur bhi mast lagti hai.',
    image: asset('sweet-jalebi.jpg'),
  },
  {
    name: 'Milk Barfi',
    note: 'Simple, clean aur wohi ghar jaisa creamy swaad.',
    image: asset('sweet-kaju-katli.jpg'),
  },
  {
    name: 'Rasgulla',
    note: 'Juicy aur halka, mithaas perfectly balanced.',
    image: asset('sweet-peda-platter.jpg'),
  },
  {
    name: 'Dry Fruit Roll',
    note: 'Premium gifting ke liye classy aur full-on festive.',
    image: asset('festive-gift-box.jpg'),
  },
];

export const festivalMoments = [
  {
    title: 'Diwali Gift Boxes',
    text: 'Office gifting ho ya ghar ki mithaas, custom packing ke saath ready.',
    image: asset('festive-gift-box.jpg'),
  },
  {
    title: 'Wedding Mithai Trays',
    text: 'Shagun ke liye elegant trays, dry fruit blends aur personalized selection.',
    image: asset('sweet-peda-platter.jpg'),
  },
  {
    title: 'Ghar Ki Chhoti Party',
    text: 'Weekend pooja, naamkaran ya family get-together, sab ke liye sweet combos.',
    image: asset('sweet-ladoo-platter.jpg'),
  },
];

export const testimonials = [
  {
    text: 'Jalebi aur fafda yahan ka Sunday ritual ban gaya hai. Taste jo actual ghar jaisa lage.',
    name: 'Neha ben, Alkapuri',
  },
  {
    text: 'Shaadi ke return gift boxes kaafi classy bane the. Guests ne genuinely poocha kahan se liya.',
    name: 'Parth, Gotri',
  },
  {
    text: 'Kaju katli fresh thi, aur packing bhi mast. WhatsApp se order karna super easy laga.',
    name: 'Ritika, Karelibaug',
  },
];

export const values = [
  {
    title: 'Shuddh Ingredients',
    text: 'Desi ghee, clean dry fruits aur fresh milk-based batches. No shortcut vibes.',
  },
  {
    title: 'Family Ki Nazakat',
    text: 'Har recipe mein ghar ka discipline aur mithaas dono saath chalte hain.',
  },
  {
    title: 'Vadodara Connection',
    text: 'Local tastes ko samajh ke bana hua menu, festive season se daily cravings tak.',
  },
];

export const storyMoments = [
  {
    year: '1998',
    title: 'Ek Chhoti Si Dukaan, Bade Sapne',
    text: 'Mandvi ke paas se shuru hua safar, jahan se local families ne humein apna mithaiwala bana diya.',
  },
  {
    year: '2008',
    title: 'Wedding Orders Ka Naam Bana',
    text: 'Customized trays, bulk packing aur dependable delivery ne humein shaadi season favorite banaya.',
  },
  {
    year: '2026',
    title: 'Traditional Dil, Modern Touch',
    text: 'Ab website, WhatsApp orders aur festive combos ke saath same trusted taste online bhi.',
  },
];

export const peopleGallery = [
  {
    title: 'Gift Box Display',
    image: asset('festive-gift-box.jpg'),
  },
  {
    title: 'Fresh Sweet Platter',
    image: asset('sweet-peda-platter.jpg'),
  },
  {
    title: 'Jalebi Fresh Batch',
    image: asset('sweet-jalebi.jpg'),
  },
];

export const menuSections = [
  {
    title: 'Traditional Mithai',
    description: 'Wohi classic favourites jo har ghar ki list mein rehte hi hain.',
    items: [
      {
        name: 'Motichoor Ladoo',
        detail: 'Soft boondi pearls, festive orange glow aur desi ghee ka rich finish.',
        image: asset('sweet-motichoor-box.jpg'),
      },
      {
        name: 'Kesar Peda',
        detail: 'Milk peda with saffron warmth, pooja aur gifting dono ke liye perfect.',
        image: asset('sweet-peda-platter.jpg'),
      },
      {
        name: 'Gulab Jamun',
        detail: 'Dark golden, syrupy aur bilkul melt-in-mouth.',
        image: asset('sweet-ladoo-platter.jpg'),
      },
      {
        name: 'Coconut Barfi',
        detail: 'Light texture, nariyal ka clean sweetness aur nostalgic vibe.',
        image: asset('sweet-kaju-katli.jpg'),
      },
    ],
  },
  {
    title: 'Dry Fruit Sweets',
    description: 'Premium gifting ya khaas mehmaan, dono ke liye thoda royal touch.',
    items: [
      {
        name: 'Anjeer Delight',
        detail: 'Fig, pista aur dates ka wholesome sweet bite.',
        image: asset('festive-gift-box.jpg'),
      },
      {
        name: 'Pista Lauj',
        detail: 'Smooth pista richness with a soft festive finish.',
        image: asset('sweet-kaju-katli.jpg'),
      },
      {
        name: 'Dry Fruit Bites',
        detail: 'Refined sugar se light, dry fruit se full loaded.',
        image: asset('festive-gift-box.jpg'),
      },
      {
        name: 'Kaju Anjeer Roll',
        detail: 'Elegant slices jo gift boxes mein instantly classy lagte hain.',
        image: asset('sweet-kaju-katli.jpg'),
      },
    ],
  },
  {
    title: 'Namkeen',
    description: 'Meetha ke saath thoda chatpata toh banta hai, boss.',
    items: [
      {
        name: 'Fafda',
        detail: 'Crispy Gujarat-style strips, Sunday breakfast ka hero.',
        image: asset('local-vendor-street.jpg'),
      },
      {
        name: 'Bhavnagari Gathiya',
        detail: 'Light, crunchy aur chai-time ke liye perfect.',
        image: asset('vadodara-market-street.jpg'),
      },
      {
        name: 'Masala Chivda',
        detail: 'Peanuts, curry leaves aur balanced masala ka solid combo.',
        image: asset('local-vendor-street.jpg'),
      },
      {
        name: 'Mini Kachori',
        detail: 'Crisp outside, spicy inside, aur ek se zyada toh pakka.',
        image: asset('vadodara-market-street.jpg'),
      },
    ],
  },
];

export const orderTypes = [
  {
    title: 'Wedding Sweets',
    text: 'Shagun boxes, tray styling aur family functions ke liye custom mithai selection.',
    image: asset('festive-gift-box.jpg'),
  },
  {
    title: 'Bulk Orders',
    text: 'Office events, society celebrations aur corporate gifting ke liye quantity-ready batches.',
    image: asset('festive-gift-box.jpg'),
  },
  {
    title: 'Festival Packs',
    text: 'Diwali, Rakhi, Navratri ya New Year ke liye ready combos with premium packaging.',
    image: asset('sweet-peda-platter.jpg'),
  },
];

export const processSteps = [
  'Apni requirement WhatsApp ya call par share karo.',
  'Hum taste, quantity aur budget ke hisaab se sweet plan suggest karenge.',
  'Packing aur delivery/pickup timing confirm karke order lock ho jayega.',
];

export const offers = [
  {
    title: 'Diwali Combo',
    text: '2 kg assorted mithai + dry fruit bites + festive box wrapping.',
  },
  {
    title: 'Shaadi Return Box',
    text: 'Minimum 50 boxes ke saath custom ribbon aur message tag options.',
  },
  {
    title: 'Office Sweet Treat',
    text: 'Bulk kaju katli, mini ladoo aur namkeen mix for team celebrations.',
  },
];

export const comboPacks = [
  {
    name: 'Classic Ghar Wala Box',
    items: 'Kaju Katli, Milk Barfi, Motichoor Ladoo',
    vibe: 'Simple, premium aur har age group ke liye safe favourite.',
  },
  {
    name: 'Vadodara Celebration Pack',
    items: 'Jalebi, Fafda, Peda, Chivda',
    vibe: 'Weekend brunch ya festival morning ka proper local combo.',
  },
  {
    name: 'Royal Dry Fruit Box',
    items: 'Anjeer Delight, Pista Lauj, Dry Fruit Bites',
    vibe: 'Corporate gifting aur khaas mehmaan moments ke liye.',
  },
];

export const festivalCalendar = [
  {
    festival: 'Raksha Bandhan',
    note: 'Gift-ready boxes aur sibling-special mithai picks.',
  },
  {
    festival: 'Navratri',
    note: 'Fasting-friendly options aur light gifting assortments.',
  },
  {
    festival: 'Diwali',
    note: 'Sabse loved season: premium hampers, custom branding, festive trays.',
  },
  {
    festival: 'Wedding Season',
    note: 'Bulk packing, elegant trays, personalized sweet curation.',
  },
];
