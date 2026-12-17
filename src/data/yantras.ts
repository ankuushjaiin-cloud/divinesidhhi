export type YantraCategory = 'combo' | 'individual';
export type YantraGoal = 'wealth' | 'career' | 'courage' | 'harmony';

export interface SadhanaStep {
  label: string;
  text: string;
  isMono?: boolean;
}

export interface YantraItem {
  id: string;
  title: string;
  shortTitle: string;
  type: YantraCategory;
  typeLabel: string;
  subtitle: string;
  badge: string;
  badgeIcon: string;
  specLine: string;
  cardSummary: string;
  detailSummary: string;
  price: number;
  img: string;
  alt: string;
  goals: YantraGoal[];
  searchKeywords: string;
  whyTitle: string;
  why: string;
  uses: string[];
  specs: Array<[string, string, boolean?]>;
  ritual: string;
  mantra: string;
  sadhanaSteps: SadhanaStep[];
  leadAcharyaId: string;
  leadAcharyaRole: string;
  pairWith?: {
    comboId: string;
    label: string;
  };
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAA5x9uUwMpQGIUCYTUYik7F5oC81MTlYZP89QbXUnQ71Z_ODiTaIpQWHksQpBOU9PUFrTV2SLetc67ul-a8xlu-Oej3UsSuSthO2B6tmDsttLLcLdZoekoreWDVW70rkbF2f4wY9O98tbicifrp8ypeBUBJMF_iws6yd1NEACPGtwnRobuX6r2eDp5Y62hEyiwVsmt_IrTwroVQ7NKlnC_Rgv_vh1RgYkPo4JjME_rzoM7GZ6lAeT4SQ';

export const IMG_SURYA_KUBER_COMBO =
  'https://lh3.googleusercontent.com/aida/ALJJyrBCcBvFE9w_cAiMXK4VideIvzAFexsplE5X2C1ClRtU0QbTz9oSccA_RK5ojce7StPXqf_uurGroS2fbQ63IPgw2JQZ6Wd4-Keak9IZ7Gp83eKmkb_ZnT-Vr8xuEhDiXD5EmvF2AS3BfbcsooXVdgURDNe-RAbZl7Orfa9cJ5wgIHqL8GsHz147HUm5r3Aqa40iJEScGD4fPf63kyaL7lrz7Mx9eyaMq6Nlj_t-rvN3o0YCFDe2QRVEh5a6SJ61xtP2';

export const IMG_MANGAL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCTsdYPjrofjOy-ol81quFt4osZBqLckhjBBJvlJPAIG1R7wX9MfXvd8xfIe0Uyp2IN5LeCFCFLVyjXDix3yV7BesWeZPK83YtsGlrGAIOLdQNZ4H9EAXO2LuPCQL-3wsKymFMu3CI5Et82YtTOWqehQhxGDh-0dJcfla72rFs_JJ161El1Vm3zS1uaB0jWfYsBXgOqk-rXC0UbuUw_tpZFaiTT1TzpJSry7ewnBvKqsg8RVCBZ';

export const IMG_SHREE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCHWmVydZzrlkqZzsiKurlnF6XI2qvby_dnKPU0u9pv82gfitPQL9fbXzXSWEMIlgGnDs7OF8ufrHZeskGezFDtHy3KmwQrHuxsGSr3niqGUKqrZGmZK7gQESMi0r-9WqiJviQODT5_nWqFKekxZ6SZcGbpYj9-ez8kaH7-T1pL_0ER1HN7OjCt9ylRoC4U7VeHoo4HkDiGT4T0vbfGy7gYAxc__CDpnpSthko3QM7PPuRTTbeZ';

export const IMG_SURYA =
  'https://lh3.googleusercontent.com/aida/ALJJyrDtmLm48yYTtxrroT-XjO5q00dJmRDH6uu92vrFfuuOWeoFdzjAf_bQcVzfOZ2BB8jViCcojxCoTRJmcyKp3CUPotOt6eiMo2UfFZdVjhYyrgMQns8esRFa2mRSz-PCwWUeBOAOO1d1AWstONAapL0uk-4AjO7o-ZyxaW8fu4GyW2uG8LAx-YVYK8Ufmc9FkDg8CmqXPUJ2W0ouSqBcP5maKa5XFg0bpJCExGoOxB-gkPfQYtyu';

export const IMG_KUBER =
  'https://lh3.googleusercontent.com/aida/ALJJyrCjptUcNKcrKOu6LpsqT53_8IwhbyhMzhcxv4NxU0Urqq4WqJIe9JYQMzCbeuE30-mZzzYo3BXveigUnqIMVy8DMd8zg6D6QLpP5OKH7Wg4jkAMNFkLN2Do8P4lLQ3icPOUn4KbYbXOwbTABvZUmtwyLFC9ZzafDBdKA8kndPvV3VuIabzfK4qbJQIZERUrR8t6_CMzKrDZDUMmfPnFzqimtUkxAr0cd5rh4iuL099rosqC2pQ';

export const YANTRAS: YantraItem[] = [
  {
    id: 'surya-kuber-combo',
    title: 'Surya + Kuber Yantra Combo',
    shortTitle: 'Surya + Kuber Combo',
    type: 'combo',
    typeLabel: 'Two-Yantra Combo',
    subtitle: 'Two-Yantra Synergistic Pair · 24K Gold-Plated Copper',
    badge: 'Two-Yantra Synergistic Pair · East / North-East',
    badgeIcon: 'auto_awesome',
    specLine: '24K Gold-Plated Copper · Dual 3" × 3"',
    cardSummary:
      "Pairs solar career recognition with Kuber's steady financial treasury—crafted for founders, managers, and families building lasting prosperity.",
    detailSummary:
      'Unites Surya’s leadership radiance with Kuber’s steady financial treasury in one paired Prana Pratishtha consecration.',
    price: 145,
    img: IMG_SURYA_KUBER_COMBO,
    alt: 'Surya and Kuber Yantra Two-Plate Combination in 24K Gold-Plated Copper',
    goals: ['wealth', 'career'],
    searchKeywords: 'surya kuber combo wealth career leadership abundance sun treasury',
    whyTitle: 'Why Have Surya & Kuber Together',
    why: 'In Jyotish shastra, earning authority (Surya) without wealth retention (Kuber) leads to burnout, while wealth without leadership stalls growth. This dual set aligns both energies in one sacred frame.',
    uses: [
      'Supports career advancement, executive presence, and business expansion.',
      'Stabilizes cash flow, treasury reserves, and prudent financial decisions.',
      'Ideal for entrepreneurs, corporate leaders, and dual-income households.',
      'Saves $28 compared to separate individual energizations.'
    ],
    specs: [
      ['Material', '24K Gold-Plated Pure Copper', false],
      ['Dimensions', 'Two 3" × 3" Plates (140 g total)', true],
      ['Ruling Deities', 'Lord Surya & Lord Kuber', false],
      ['Placement', 'East or North-East desk / altar', false],
      ['Energization', '1,008 Aditya Hridayam & Kuber Beej Mantras', false]
    ],
    ritual:
      'Consecrated jointly on a Sunday rising Shukla Paksha Muhurat with 1,008 Aditya Hridayam and Kuber Beej mantra recitations.',
    mantra: 'Om Hraam Hreem Hraum Sah Suryaya Namah · Om Shreem Hreem Kleem Kuberaya Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place on an East or North-East altar or executive desk facing West.' },
      { label: '2. Best Day', text: 'Install on Sunday morning or Thursday morning after sunrise.' },
      { label: '3. Mantra', text: 'Om Hraam Hreem Hraum Sah Suryaya Namah', isMono: true }
    ],
    leadAcharyaId: 'raghavendra',
    leadAcharyaRole: 'Lead Surya & Kuber Consecration Acharya'
  },
  {
    id: 'mangal-rahu-combo',
    title: 'Mangal + Rahu Shanti Combo',
    shortTitle: 'Mangal + Rahu Combo',
    type: 'combo',
    typeLabel: 'Two-Yantra Combo',
    subtitle: 'Two-Yantra Protective Pair · Pure Copper & Brass',
    badge: 'Two-Yantra Protective Pair · South-East',
    badgeIcon: 'shield',
    specLine: 'Pure Copper & Brass · Dual 3" × 3"',
    cardSummary:
      'Harmonizes Mars vitality with Rahu mental calm—recommended for real estate decisions, legal clarity, and Manglik balance.',
    detailSummary:
      'Harmonizes Mars action with Rahu mental clarity—recommended for navigating complex property, legal, or career transitions.',
    price: 138,
    img: IMG_MANGAL,
    alt: 'Mangal and Rahu Shanti Yantra Combo',
    goals: ['courage', 'harmony'],
    searchKeywords: 'mangal rahu shanti combo courage protection property manglik dosha',
    whyTitle: 'Why Have Mangal & Rahu Shanti Together',
    why: 'When Mars energy is agitated by Rahu transits, it can manifest as impulsiveness, property delays, or restless anxiety. Pairing these two yantras grounds action in calm discernment.',
    uses: [
      'Balances Manglik Dosha and sharpens focus during major property or legal matters.',
      'Reduces sudden obstacles, mental restlessness, and workplace friction.',
      'Encourages steady physical vitality and disciplined courage.'
    ],
    specs: [
      ['Material', 'Pure Copper & Antique Brass', false],
      ['Dimensions', 'Two 3" × 3" Plates (135 g total)', true],
      ['Ruling Deities', 'Lord Mangala & Rahu Shanti', false],
      ['Placement', 'South-East or Puja Room', false],
      ['Energization', '1,008 Mangal Gayatri & Rahu Shanti Chants', false]
    ],
    ritual:
      'Purified with red sandalwood and energized on an auspicious Tuesday with 1,008 Mangal Gayatri and Rahu Shanti chants.',
    mantra: 'Om Kraam Kreem Kraum Sah Bhaumaya Namah · Om Bhram Bhreem Bhraum Sah Rahave Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place in the South-East zone or clean household Puja room.' },
      { label: '2. Best Day', text: 'Install on Tuesday morning or Saturday evening.' },
      { label: '3. Mantra', text: 'Om Kraam Kreem Kraum Sah Bhaumaya Namah', isMono: true }
    ],
    leadAcharyaId: 'vikramaditya',
    leadAcharyaRole: 'Mangal & Rahu Shanti Acharya'
  },
  {
    id: 'shree-saraswati-combo',
    title: 'Shree + Saraswati Combo',
    shortTitle: 'Shree + Saraswati Combo',
    type: 'combo',
    typeLabel: 'Two-Yantra Combo',
    subtitle: 'Two-Yantra Harmony Pair · 24K Gold-Plated Brass',
    badge: 'Two-Yantra Harmony Pair · North-East',
    badgeIcon: 'auto_awesome',
    specLine: '24K Gold-Plated Brass · Dual 3.5" × 3.5"',
    cardSummary:
      "Combines Lakshmi's household abundance with Saraswati's creative discernment—ideal for educators, physicians, and family homes.",
    detailSummary:
      'Combines Maa Lakshmi’s abundance with Maa Saraswati’s wisdom and discernment—crafted for educators, physicians, and families.',
    price: 152,
    img: IMG_SHREE,
    alt: 'Shree and Saraswati Yantra Combo',
    goals: ['wealth', 'harmony'],
    searchKeywords: 'shree saraswati combo harmony wisdom abundance household lakshmi vastu',
    whyTitle: 'Why Have Shree & Saraswati Together',
    why: 'True prosperity pairs material abundance (Shree/Lakshmi) with wisdom and creative clarity (Saraswati). This combination nurtures peaceful, thriving homes and lifelong learners.',
    uses: [
      'Invites Vastu balance, domestic peace, and grateful abundance.',
      'Supports clarity of speech, research, creative arts, and academic focus.',
      'Well-suited for physicians, educators, writers, and family living rooms.'
    ],
    specs: [
      ['Material', '24K Gold-Plated Heavy Brass', false],
      ['Dimensions', 'Two 3.5" × 3.5" Plates (190 g total)', true],
      ['Ruling Deities', 'Maa Mahalakshmi & Maa Saraswati', false],
      ['Placement', 'North-East (Ishanya) corner', false],
      ['Energization', 'Sri Suktam & Saraswati Vandana', false]
    ],
    ritual:
      'Energized on a Friday morning with Sri Suktam and Saraswati Vandana recitations by Dr. Meenakshi Iyer.',
    mantra: 'Om Shreem Hreem Shreem Kamale Kamalalaye · Om Aim Saraswatyai Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place in the North-East (Ishanya) corner of your home or study.' },
      { label: '2. Best Day', text: 'Install on Friday morning on a fresh silk or cotton cloth.' },
      { label: '3. Mantra', text: 'Om Aim Saraswatyai Namah', isMono: true }
    ],
    leadAcharyaId: 'meenakshi',
    leadAcharyaRole: 'Shree Vidya & Vastu Acharya'
  },
  {
    id: 'surya-yantra',
    title: 'Surya Yantra',
    shortTitle: 'Surya Yantra',
    type: 'individual',
    typeLabel: 'Individual Yantra · Sun',
    subtitle: 'Individual Yantra · Sun / Leadership',
    badge: 'Ruling Planet: Surya (Sun) · Direction: East',
    badgeIcon: 'wb_sunny',
    specLine: '24K Gold-Plated Copper · 3" × 3"',
    cardSummary:
      'Strengthens solar vitality, self-confidence, and professional recognition—especially supportive during weak Sun planetary periods.',
    detailSummary:
      'A sacred geometric instrument of Lord Surya—engraved on pure 24K gold-plated copper and consecrated with 1,008 solar mantras to cultivate vitality, leadership authority, and professional recognition.',
    price: 85,
    img: IMG_SURYA,
    alt: 'Surya Yantra in 24K Gold-Plated Copper',
    goals: ['career'],
    searchKeywords: 'surya yantra individual sun career leadership vitality recognition',
    whyTitle: 'Why Someone Should Have a Surya Yantra',
    why: 'In Vedic astrology (Jyotish), the Sun (Surya) governs soul purpose, self-confidence, vitality, and standing in the world. When the Sun is weak or afflicted in a birth chart—or during demanding career transitions—effort often goes unrecognized. An energized Surya Yantra acts as a steady geometric anchor for solar clarity and disciplined leadership.',
    uses: [
      'Supports career promotions, executive presence, and clear decision-making.',
      'Strengthens personal resilience, daily energy, and freedom from self-doubt.',
      'Traditional Jyotish support for individuals in public service, medicine, management, and entrepreneurship.',
      'Harmonizes East-facing workspaces and study desks according to Vastu principles.'
    ],
    specs: [
      ['Material', '24K Gold-Plated Pure Copper', false],
      ['Dimensions', '3" × 3" (76 mm × 76 mm)', true],
      ['Weight', '70 grams', true],
      ['Geometry', '12-Petal Solar Lotus & 3×3 Magic Square', false],
      ['Energization', '1,008 Aditya Hridayam & Beej Mantras', false]
    ],
    ritual:
      'Energized at sunrise on Sunday with copper-vessel Arghya and 1,008 Surya Beej mantras.',
    mantra: 'Om Hraam Hreem Hraum Sah Suryaya Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place on the East wall or Northeast altar facing West so you face East during prayer.' },
      { label: '2. Best Day', text: 'Install on a Sunday morning within one hour after local sunrise.' },
      { label: '3. Mantra', text: 'Om Hraam Hreem Hraum Sah Suryaya Namah', isMono: true }
    ],
    leadAcharyaId: 'raghavendra',
    leadAcharyaRole: 'Lead Surya Consecration Acharya',
    pairWith: {
      comboId: 'surya-kuber-combo',
      label: 'Pair with Kuber Yantra ($145 Combo)'
    }
  },
  {
    id: 'kuber-yantra',
    title: 'Kuber Yantra',
    shortTitle: 'Kuber Yantra',
    type: 'individual',
    typeLabel: 'Individual Yantra · North',
    subtitle: 'Individual Yantra · Wealth & Treasury',
    badge: 'Deity: Lord Kuber · Direction: North',
    badgeIcon: 'account_balance',
    specLine: '24K Gold-Plated Copper · 3" × 3"',
    cardSummary:
      'Dedicated to Lord Kuber, custodian of celestial wealth—placed in home safes or work desks to stabilize cash flow and savings.',
    detailSummary:
      'Dedicated to Lord Kuber, the Vedic custodian of celestial wealth—precision-engraved on 24K gold-plated copper and energized with 1,008 Kuber mantras to stabilize cash flow, savings, and ethical prosperity.',
    price: 88,
    img: IMG_KUBER,
    alt: 'Kuber Yantra in 24K Gold-Plated Copper',
    goals: ['wealth'],
    searchKeywords: 'kuber yantra individual wealth treasury business prosperity north',
    whyTitle: 'Why Someone Should Have a Kuber Yantra',
    why: 'While Goddess Lakshmi represents the flow of abundance, Lord Kuber is the treasurer who preserves and multiplies resources responsibly. Many households and businesses earn well yet struggle with unexpected expenses or capital leakage. An energized Kuber Yantra anchors financial discipline, North-direction Vastu energy, and steady asset growth.',
    uses: [
      'Placed in home safes, accounting desks, or North-facing office shelves to protect reserves.',
      'Supports steady business revenue, debt clearance, and patient long-term investing.',
      'Enhances North-zone Vastu energy in apartments, retail shops, and studios.',
      'Pairs seamlessly with Surya Yantra when seeking both leadership authority and treasury growth.'
    ],
    specs: [
      ['Material', '24K Gold-Plated Pure Copper', false],
      ['Dimensions', '3" × 3" (76 mm × 76 mm)', true],
      ['Weight', '72 grams', true],
      ['Geometry', '72-Total Sacred Numeric Grid', false],
      ['Energization', '1,008 Kuber Ashtottara & Beej Mantras', false]
    ],
    ritual:
      'Consecrated on Thursday or Dhanteras Muhurat with turmeric-kumkum archana and 1,008 Kuber mantras.',
    mantra: 'Om Shreem Hreem Kleem Kuberaya Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place in the North zone (Kuber sthana) or inside your home treasury/safe.' },
      { label: '2. Best Day', text: 'Install on Thursday morning or Friday evening on a clean yellow/ivory cloth.' },
      { label: '3. Mantra', text: 'Om Shreem Hreem Kleem Kuberaya Namah', isMono: true }
    ],
    leadAcharyaId: 'raghavendra',
    leadAcharyaRole: 'Kuber & Treasury Vastu Acharya',
    pairWith: {
      comboId: 'surya-kuber-combo',
      label: 'Pair with Surya Yantra ($145 Combo)'
    }
  },
  {
    id: 'mangal-yantra',
    title: 'Mangal Yantra',
    shortTitle: 'Mangal Yantra',
    type: 'individual',
    typeLabel: 'Individual Yantra · Mars',
    subtitle: 'Individual Yantra · Mars / Courage',
    badge: 'Ruling Planet: Mangala (Mars) · Direction: South',
    badgeIcon: 'local_fire_department',
    specLine: 'Pure Copper · 3" × 3"',
    cardSummary:
      'Channels Mars into constructive courage, land and property stability, and relief from debt or Mangal Dosha friction.',
    detailSummary:
      'Hand-engraved in pure copper and energized on Tuesday morning to channel Mars into constructive courage, property stability, and relief from Mangal Dosha friction.',
    price: 82,
    img: IMG_MANGAL,
    alt: 'Mangal Yantra in Pure Copper',
    goals: ['courage'],
    searchKeywords: 'mangal yantra individual mars courage property protection manglik',
    whyTitle: 'Why Someone Should Have Mangal Yantra',
    why: 'Mars governs physical vitality, real estate, and decisive action. When Mars is imbalanced, it can manifest as property delays, debt pressure, or relationship friction. An energized Mangal Yantra grounds that intensity into steady, constructive courage.',
    uses: [
      'Traditional Jyotish support for balancing Mangal Dosha in marriage and partnerships.',
      'Supports land, home, and real-estate acquisition without protracted delays.',
      'Encourages calm stamina, focus, and freedom from debt stress.'
    ],
    specs: [
      ['Material', '99.9% Pure Engraved Copper', false],
      ['Dimensions', '3" × 3" (76 mm × 76 mm)', true],
      ['Weight', '68 grams', true],
      ['Best Day', 'Tuesday Morning', false],
      ['Mantra', 'Om Kraam Kreem Kraum Sah Bhaumaya Namah', true]
    ],
    ritual:
      'Energized on Tuesday morning with red hibiscus offerings and 1,008 Mangal Beej chants.',
    mantra: 'Om Kraam Kreem Kraum Sah Bhaumaya Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place in the South zone of your Puja altar on a clean red or copper base.' },
      { label: '2. Best Day', text: 'Install on Tuesday morning within two hours of sunrise.' },
      { label: '3. Mantra', text: 'Om Kraam Kreem Kraum Sah Bhaumaya Namah', isMono: true }
    ],
    leadAcharyaId: 'vikramaditya',
    leadAcharyaRole: 'Mangal & Property Remedy Acharya'
  },
  {
    id: 'shree-yantra',
    title: 'Shree Yantra',
    shortTitle: 'Shree Yantra',
    type: 'individual',
    typeLabel: 'Individual Yantra · Shree',
    subtitle: 'Individual Yantra · Holistic Prosperity',
    badge: 'Deity: Maa Tripura Sundari / Lakshmi · Direction: North-East',
    badgeIcon: 'brightness_7',
    specLine: '24K Gold-Plated Brass · 3.5" × 3.5"',
    cardSummary:
      'Nine interlocking triangles representing cosmic balance—invites peaceful abundance, Vastu harmony, and focused meditation.',
    detailSummary:
      'Nine interlocking triangles in 24K gold-plated brass representing cosmic harmony—energized with Sri Suktam to invite peaceful abundance and Vastu balance.',
    price: 95,
    img: IMG_SHREE,
    alt: 'Shree Yantra in Gold-Plated Brass',
    goals: ['wealth', 'harmony'],
    searchKeywords: 'shree yantra individual lakshmi harmony prosperity meditation vastu',
    whyTitle: 'Why Someone Should Have Shree Yantra',
    why: 'Revered as the sovereign of all yantras, the Shree Yantra aligns subtle space energy in homes and studios, uniting inner calm with graceful material well-being.',
    uses: [
      'Anchors daily meditation, mindfulness, and peaceful household atmosphere.',
      'Harmonizes Vastu imbalances in apartments and home offices.',
      'Invites holistic prosperity without restlessness.'
    ],
    specs: [
      ['Material', '24K Gold-Plated Heavy Brass', false],
      ['Dimensions', '3.5" × 3.5" (89 mm × 89 mm)', true],
      ['Weight', '95 grams', true],
      ['Best Day', 'Friday or Purnima', false],
      ['Mantra', 'Om Shreem Hreem Shreem Mahalakshmyai Namah', true]
    ],
    ritual:
      'Consecrated on Purnima (Full Moon) or Friday with Sri Suktam and Lalita Sahasranama.',
    mantra: 'Om Shreem Hreem Shreem Mahalakshmyai Namah',
    sadhanaSteps: [
      { label: '1. Direction', text: 'Place in the North-East altar facing West so you face East during meditation.' },
      { label: '2. Best Day', text: 'Install on Friday morning or Purnima (Full Moon) evening.' },
      { label: '3. Mantra', text: 'Om Shreem Hreem Shreem Mahalakshmyai Namah', isMono: true }
    ],
    leadAcharyaId: 'meenakshi',
    leadAcharyaRole: 'Shree Vidya & Vastu Acharya'
  }
];

export function getYantraById(id: string): YantraItem {
  return YANTRAS.find((y) => y.id === id) ?? YANTRAS[0];
}
