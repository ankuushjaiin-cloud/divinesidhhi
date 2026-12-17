export type AstrologerSpecialty = 'career' | 'vastu' | 'mangal' | 'numerology';

export interface AstrologerReview {
  text: string;
  author: string;
}

export interface AstrologerProfile {
  id: string;
  name: string;
  img: string;
  shortExperience: string;
  credentials: string;
  specialty: AstrologerSpecialty;
  specialtyTitle: string;
  shortSummary: string;
  fee: number;
  duration: string;
  languages: string[];
  languagesDisplay: string;
  searchKeywords: string;
  bio: string;
  yantraIds: string[];
  reviews: AstrologerReview[];
}

export const ASTROLOGERS: AstrologerProfile[] = [
  {
    id: 'raghavendra',
    name: 'Acharya Raghavendra Shastri',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBgb8rRuIJByhxurHXxxuCsq47uT1dIJmSdd2t2dXvj9907ImpSConHUanArh_KDz2w1yBrb62h6dCFK_4QZVieWdrr97jkPSRbWhdb2dNY9d1Ojnpgza60AkLAUbq0e6Wud3tqX5ycNlm7fGbJH34pQh7_Z2G6TQxjtFGHuTabAglM0hxOdCnon3nLAk_4MTUWBehBgzeCoCYZFB9T7jXbRiSc7dK_jptUT58jtW_tfr_BngEety1-ZjHNGhNO_w',
    shortExperience: '22 yrs exp · Varanasi Lineage',
    credentials: '22 yrs experience · Varanasi Jyotish Lineage · 3,400+ Consultations',
    specialty: 'career',
    specialtyTitle: 'Surya, Kuber & Career Kundali',
    shortSummary:
      'Specializes in solar dasha alignment, executive decision timing, and dual-yantra prescriptions for business growth.',
    fee: 65,
    duration: '30 min private session',
    languages: ['english', 'hindi', 'sanskrit'],
    languagesDisplay: 'English · Hindi · Sanskrit',
    searchKeywords: 'raghavendra shastri surya kuber career kundali varanasi',
    bio: 'Trained in classical Parashari Jyotish and Vedic Karmakanda in Varanasi, Acharya Raghavendra advises founders, executives, and families across North America, Europe, and Asia. He specializes in diagnosing planetary bottlenecks in career and treasury, prescribing energized Surya, Kuber, or dual-yantra pairings only when genuinely indicated by your natal chart.',
    yantraIds: ['surya-kuber-combo', 'surya-yantra', 'kuber-yantra'],
    reviews: [
      {
        text: '"Clear, grounded explanation of my Sun dasha without any fear tactics. Recommended the Surya + Kuber combo and exact East placement."',
        author: '— Rajesh K., 42 · London'
      },
      {
        text: '"Punctual, respectful, and thorough. Received my Prana Pratishtha certificate alongside the energized copper plate."',
        author: '— Priya M., 34 · Chicago'
      }
    ]
  },
  {
    id: 'meenakshi',
    name: 'Dr. Meenakshi Iyer',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDjFRMONoGjR_S9JCsNB-bHksp5KCtiRoRSaHKdAcoeBotnXOocJ6dVIzlxMdJE_2rWFGOPqj1MqXAOlCV6Iwu_sMX3ueAEIEoJ7CF5YqP02HdXtT4Av_CtZpSlhxFOBy0Ef3HmVTfb6viB1NtRum85GV30Km-Px9AsnYBswq28uEGRt7fK5D0hI3h-IAR9yxdhYxq-yxeMtDvtANgrodf3dObN4aUn1cr2FCxQPyeofwtR9NusO-d7pp8GNJbG',
    shortExperience: '16 yrs exp · PhD Vedic Studies',
    credentials: '16 yrs experience · PhD Vedic Studies · 2,850+ Consultations',
    specialty: 'vastu',
    specialtyTitle: 'Shree Vidya, Vastu & Family Harmony',
    shortSummary:
      'Guides men and women globally on home altar placement, relationship harmony, and Shree + Saraswati energization.',
    fee: 75,
    duration: '45 min private session',
    languages: ['english', 'tamil', 'hindi'],
    languagesDisplay: 'English · Tamil · Hindi',
    searchKeywords: 'meenakshi iyer vastu shree vidya family harmony saraswati',
    bio: 'Holding a doctorate in Sanskrit & Vedic Vastu Shastra, Dr. Meenakshi Iyer works with women and men aged 25–65 on domestic harmony, home-altar geometry, and Shree Vidya sadhana. Her sessions include a practical room-direction audit so your yantra sits in its most receptive Vastu zone.',
    yantraIds: ['shree-saraswati-combo', 'shree-yantra', 'kuber-yantra'],
    reviews: [
      {
        text: '"Dr. Iyer walked through our apartment floor plan and helped us place our Shree + Saraswati combo with calm precision."',
        author: '— Deepa N., 39 · Singapore'
      },
      {
        text: '"Warm, scholarly, and deeply reassuring. Her mantra guidance made daily practice effortless."',
        author: '— Arjun S., 51 · San Jose'
      }
    ]
  },
  {
    id: 'vikramaditya',
    name: 'Pandit Vikramaditya Joshi',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAgoLevFGgY1_WfNRyFifA7udfZ3o_BQD_ZmQG1gsZ4AqXTSoK6mHfR0RWc1PKpKLnE2JAr2Nk8oYxINq6sKHsfloZ_-bt1KcQUsIeudGIH4YCrFcHG44S7VPjsxFpqVjEpXySiaFvJ26WDinTTCUmy4fYaJda3P7OfWp-TBOlDVUoZEl32gpaUzyihw8B6ExYRHhNWgTdHgQQyzCznkA6EHi4jx-he9Rm2KvZuC-69IlHHjaVx4GXPsXFN89Abzft0',
    shortExperience: '19 yrs exp · Pune Jyotish Kendra',
    credentials: '19 yrs experience · Pune Jyotish Kendra · 3,100+ Consultations',
    specialty: 'mangal',
    specialtyTitle: 'Mangal Dosha, Property & Remedies',
    shortSummary:
      'Advises on Mars and Rahu planetary transits, real-estate timing, and personalized mantra sadhana routines.',
    fee: 60,
    duration: '30 min private session',
    languages: ['english', 'marathi', 'hindi'],
    languagesDisplay: 'English · Marathi · Hindi',
    searchKeywords: 'vikramaditya joshi mangal dosha property remedies rahu pune',
    bio: 'Pandit Vikramaditya Joshi focuses on planetary transit remedies, Mangal Dosha balance, and real-estate or legal timing. He performs Tuesday Mangal and Rahu Shanti consecrations and provides step-by-step daily sankalpa instructions for busy professionals.',
    yantraIds: ['mangal-rahu-combo', 'mangal-yantra', 'surya-yantra'],
    reviews: [
      {
        text: '"Straightforward advice on Manglik balance before our wedding and property purchase. Very respectful and clear."',
        author: '— Rohan D., 31 · Mumbai'
      },
      {
        text: '"Appreciated how he explained the exact copper specification and Tuesday mantra routine."',
        author: '— Neha P., 28 · Dubai'
      }
    ]
  },
  {
    id: 'kavita',
    name: 'Vidushi Kavita Deshmukh',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB-MMezY3D-5FBxvCOgKZYPPq2q9JWDsq8nw3g6S__mMW3XiGT-RXXguliCFXXh26S-6wFBuwAJK1LoFdnKbWPLC-0k_RezWtACiqd8ME0VshB8_poWrHR9hZUBdjFCjM36IkLoTnvDqDCdnYPkBPaySVGUZIIJ4Q8OpvVOiD1aD9RFjsWSP8ltgFpwIGWhDo_6v_Lm36TFy6aPQcIRn1OzYsftzMI-_uk6dfGrkjbkn6psqGtitpa7_l41',
    shortExperience: '14 yrs exp · Vedic Numerology & Dasha',
    credentials: '14 yrs experience · Vedic Numerology & Dasha · 2,100+ Consultations',
    specialty: 'numerology',
    specialtyTitle: 'Vedic Numerology & Life Transitions',
    shortSummary:
      'Integrates Ank Jyotish with planetary Dasha analysis to guide career pivots, business naming, and first-time yantra selection.',
    fee: 55,
    duration: '30 min private session',
    languages: ['english', 'hindi', 'marathi'],
    languagesDisplay: 'English · Hindi · Marathi',
    searchKeywords: 'kavita deshmukh numerology life transitions wealth kuber',
    bio: 'Vidushi Kavita Deshmukh integrates Ank Jyotish (Vedic Numerology) with planetary Dasha analysis to guide clients through career pivots, mid-life transitions, and business naming. She helps first-time seekers select approachable individual or paired yantras.',
    yantraIds: ['kuber-yantra', 'surya-kuber-combo', 'shree-yantra'],
    reviews: [
      {
        text: '"Her numerology and dasha reading gave me clarity before launching my consulting practice."',
        author: '— Elena R., 46 · Zurich'
      },
      {
        text: '"Kind, practical, and zero jargon. She explained why Kuber Yantra suited my current cycle."',
        author: '— Siddharth V., 36 · Austin'
      }
    ]
  }
];

export function getAstrologerById(id: string): AstrologerProfile {
  return ASTROLOGERS.find((a) => a.id === id) ?? ASTROLOGERS[0];
}
