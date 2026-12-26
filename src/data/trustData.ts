export type ObjectiveCategory =
  | 'All'
  | 'Human Welfare'
  | 'Education & Digital'
  | 'Environment & Utility'
  | 'Advocacy & Rights'
  | 'Culture & Enterprise';

export interface StrategicObjective {
  id: string;
  number: string;
  title: string;
  summary: string;
  category: Exclude<ObjectiveCategory, 'All'>;
  extendedScope: string[];
  engagementNote: string;
  image?: string;
  imageCaption?: string;
}

export interface FeaturedPillar {
  id: string;
  kicker: string;
  title: string;
  deck: string;
  image: string;
  imageAlt: string;
  caption: string;
  linkedObjectiveIds: string[];
  tier: 'lead' | 'secondary';
}

export const TRUST_INFO = {
  name: 'Afzal Charitable Trust',
  logo: '/assets/aistudio/trust_logo_d246c61f.jpg',
  registrationNumber: 'ACT-08',
  established: '2026',
  address: 'Chalkshutrapur, Bogura, Bangladesh',
  email: 'info@afzalcharitabletrust.org',
  hotline: '09617401208',
  whatsappNumber: '8809617401208',
  whatsappDisplay: '+880 9617 401208',
  messengerHandle: 'afzalcharitabletrust',
  messengerUrl: 'https://m.me/afzalcharitabletrust',
  officeHours: 'Saturday – Thursday · 09:00 – 17:00 BST',
  mission:
    'Afzal Charitable Trust is dedicated to uplifting underprivileged and vulnerable communities across Bangladesh by providing essential support in education, healthcare, poverty relief, and social welfare. We strive to create an inclusive and equitable society through compassionate service, sustainable development initiatives, and empowerment programs that enable individuals to live with dignity and self-reliance. Guided by transparency, non-discrimination, and collaboration, we work tirelessly to build a brighter, healthier, and more prosperous future for all.',
  vision:
    'Afzal Charitable Trust envisions a Bangladesh where every individual, regardless of background or circumstance, has access to education, healthcare, and basic necessities for a life of dignity and opportunity. We aspire to build an inclusive, compassionate, and self-reliant society free from poverty, discrimination, and suffering. Through sustained efforts and collective partnership, we strive to create lasting change that empowers communities and transforms lives for generations to come.',
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_bogura_community_1798263522243.jpg',
  alt: 'Students reading alongside a senior mentor around a sunlit timber table inside a brick community library in Bogura, Bangladesh.',
  caption:
    'Fig. 01 — Community reading circle and mentorship initiative supporting foundational literacy across Bogura.',
};

export const OBJECTIVE_CATEGORIES: ObjectiveCategory[] = [
  'All',
  'Human Welfare',
  'Education & Digital',
  'Environment & Utility',
  'Advocacy & Rights',
  'Culture & Enterprise',
];

export const STRATEGIC_OBJECTIVES: StrategicObjective[] = [
  {
    id: 'obj-01',
    number: '01',
    title: 'Education, Research & Scholarships',
    summary:
      'Merit/need-based scholarships, STEM labs, and doctoral research endowments.',
    category: 'Education & Digital',
    extendedScope: [
      'Annual merit and need-based stipends covering tuition, textbooks, and examination fees from primary school through university.',
      'Equipping rural and semi-urban institutions with hands-on STEM laboratories and reading rooms.',
      'Establishing long-term doctoral and applied public-policy research endowments focused on national development challenges.',
    ],
    engagementNote:
      'Sponsor an annual student scholarship or donate laboratory instruments and academic reference books.',
    image: '/src/assets/images/hero_bogura_community_1798263522243.jpg',
    imageCaption: 'Reading circles and community library mentorship in Bogura.',
  },
  {
    id: 'obj-02',
    number: '02',
    title: 'Medical & Healthcare Assistance',
    summary:
      'Mobile diagnostic clinics, subsidized pharmacies, and emergency surgery sponsorships.',
    category: 'Human Welfare',
    extendedScope: [
      'Scheduled mobile diagnostic clinics bringing primary consultation, blood screening, and maternal care to underserved wards.',
      'Subsidized community pharmacy networks ensuring access to essential life-saving prescriptions.',
      'Direct emergency surgical and critical-care sponsorships assessed strictly on verified clinical need.',
    ],
    engagementNote:
      'Support diagnostic camp supplies, volunteer as a licensed physician or nurse, or fund emergency surgical care.',
    image: '/src/assets/images/healthcare_mobile_clinic_1798263523574.jpg',
    imageCaption: 'Routine blood pressure screening and geriatric consultation pavilion.',
  },
  {
    id: 'obj-03',
    number: '03',
    title: 'Poverty Relief',
    summary:
      'Dignified emergency food parcels, clean cooking fuels, and crisis income support.',
    category: 'Human Welfare',
    extendedScope: [
      'Confidential, dignified monthly dry-ration parcels distributed directly to food-insecure households without public spectacle.',
      'Transition subsidies for clean, smokeless cooking fuels that protect household respiratory health.',
      'Short-term crisis income bridges for families affected by sudden bereavement, floods, or loss of livelihood.',
    ],
    engagementNote:
      'Contribute to monthly family food baskets or assist with respectful community distribution logistics.',
  },
  {
    id: 'obj-04',
    number: '04',
    title: 'Assistance to Vulnerable Persons',
    summary:
      'Mobility aids, wheelchairs, hearing devices, and legal protection for disabled citizens.',
    category: 'Human Welfare',
    extendedScope: [
      'Provision of durable wheelchairs, crutches, white canes, and calibrated hearing aids tailored to individual needs.',
      'Accessible home-modification grants and inclusive workplace placement referrals.',
      'Dedicated legal advocacy ensuring disabled citizens receive statutory entitlements and barrier-free public access.',
    ],
    engagementNote:
      'Sponsor custom mobility devices or connect specialized audiologists and physiotherapists with our outreach desk.',
  },
  {
    id: 'obj-05',
    number: '05',
    title: 'Old Age Home & Orphanage Initiatives',
    summary:
      'Senior assisted-living sanctuaries with geriatric care and nurturing orphan foster ecosystems.',
    category: 'Human Welfare',
    extendedScope: [
      'Quiet, dignified senior assisted-living residences providing nutritious meals, companionship, and round-the-clock geriatric care.',
      'Safe, family-centered foster and residential care ecosystems for orphaned children prioritizing emotional stability and schooling.',
      'Structured guardianship oversight and independent financial auditing for every residential facility.',
    ],
    engagementNote:
      'Adopt recurring meal and medical sponsorships for senior residents or educational care plans for orphaned children.',
  },
  {
    id: 'obj-06',
    number: '06',
    title: 'Peace Initiatives',
    summary:
      'Grassroots interfaith conciliation forums and youth peace education dialogues.',
    category: 'Advocacy & Rights',
    extendedScope: [
      'Local neighborhood conciliation councils bringing elders, educators, and faith leaders together to mediate disputes peacefully.',
      'Structured youth civic dialogue workshops fostering empathy, pluralism, and non-violent conflict resolution.',
      'Community commemoration events celebrating shared civic harmony and mutual respect across districts.',
    ],
    engagementNote:
      'Host an interfaith dialogue circle or participate as a trained community mediator.',
  },
  {
    id: 'obj-07',
    number: '07',
    title: 'Charitable & General Public Utility',
    summary:
      'Clean solar-powered water filtration plants, sanitation hubs, and community cooling facilities.',
    category: 'Environment & Utility',
    extendedScope: [
      'Installation and routine water-quality testing of solar-powered drinking water filtration plants in arsenic- or salinity-prone areas.',
      'Clean, well-lit public sanitation hubs designed with safety and accessibility for women, elders, and travelers.',
      'Shaded community cooling and hydration stations activated during extreme seasonal heatwaves.',
    ],
    engagementNote:
      'Co-fund a neighborhood solar water filtration unit or support ongoing filter maintenance contracts.',
    image: '/src/assets/images/clean_water_solar_1798263522070.jpg',
    imageCaption: 'Solar-powered community drinking water filtration station serving local households.',
  },
  {
    id: 'obj-08',
    number: '08',
    title: 'Fundraising, Property & Endowments',
    summary: 'Perpetual Waqf property trusts and 100% audited philanthropy.',
    category: 'Culture & Enterprise',
    extendedScope: [
      'Transparent administration of perpetual Waqf and charitable endowment assets generating sustainable income for trust programs.',
      'Strict annual independent chartered-accountant audits with published summary statements open to public inspection.',
      'Ring-fenced donor designation ensuring every contribution reaches its stated charitable mandate.',
    ],
    engagementNote:
      'Request our endowment charter guidelines or arrange a confidential meeting with the Board of Trustees.',
  },
  {
    id: 'obj-09',
    number: '09',
    title: 'Citizen Journalism',
    summary:
      'Training grassroots youth reporters in ethical, fact-checked reporting for civic accountability.',
    category: 'Education & Digital',
    extendedScope: [
      'Practical workshops in source verification, media ethics, public-interest storytelling, and Bengali/English reporting.',
      'Equipment lending libraries supporting district-level correspondents documenting local infrastructure and civic needs.',
      'Editorial mentorship linking emerging reporters with veteran journalists and public-accountability researchers.',
    ],
    engagementNote:
      'Mentor emerging youth reporters or contribute to annual investigative journalism fellowships.',
  },
  {
    id: 'obj-10',
    number: '10',
    title: 'Environmental Awareness',
    summary:
      'Afforestation tree planting campaigns, urban waste cleanups, and climate resilience education.',
    category: 'Environment & Utility',
    extendedScope: [
      'Native-species afforestation drives across embankments, schoolyards, and urban avenues with multi-year sapling stewardship.',
      'Neighborhood solid-waste segregation pilots and canal/drainage cleanup campaigns.',
      'Practical climate-resilience curriculum equipping rural families with flood-preparedness and sustainable agriculture practices.',
    ],
    engagementNote:
      'Join seasonal tree-planting drives in Bogura or sponsor schoolyard eco-clubs.',
  },
  {
    id: 'obj-11',
    number: '11',
    title: 'Digital Learning & Security',
    summary:
      'Free youth coding labs, cyber hygiene training, and digital literacy.',
    category: 'Education & Digital',
    extendedScope: [
      'Open-access community computer and coding labs teaching foundational software engineering, spreadsheets, and vocational design.',
      'Public cyber-hygiene and online-safety seminars protecting students, families, and small merchants from digital fraud.',
      'Practical digital literacy modules helping first-generation learners access e-governance and remote livelihoods.',
    ],
    engagementNote:
      'Donate serviceable laptops, teach weekend coding cohorts, or lead online-safety workshops.',
  },
  {
    id: 'obj-12',
    number: '12',
    title: 'Third Gender & Transgender Initiatives',
    summary:
      'Vocational livelihood training, anti-discrimination advocacy, and dignified healthcare access.',
    category: 'Advocacy & Rights',
    extendedScope: [
      'Accredited vocational apprenticeships in tailoring, culinary arts, hospitality, and small-business administration.',
      'Anti-discrimination outreach partnering with local employers, landlords, and educational bodies for inclusive respect.',
      'Safe, non-judgmental primary healthcare referrals and civil documentation assistance.',
    ],
    engagementNote:
      'Partner as an inclusive employer or support skills-certification stipends and healthcare access.',
  },
  {
    id: 'obj-13',
    number: '13',
    title: 'National & International Non-Monetary Collaboration',
    summary:
      'Knowledge exchange with global research institutes and foreign medical faculties.',
    category: 'Environment & Utility',
    extendedScope: [
      'Non-monetary academic exchanges uniting Bangladeshi scholars with international universities and public-health faculties.',
      'Visiting surgical, pediatric, and clinical-training fellowships enhancing local hospital capacity.',
      'Shared open-source curricula, agricultural advisories, and humanitarian best-practice documentation.',
    ],
    engagementNote:
      'Initiate a memorandum of understanding between your university, hospital faculty, or research body and the Trust.',
  },
  {
    id: 'obj-14',
    number: '14',
    title: 'Volunteering Programs',
    summary:
      'Structured emergency volunteer corps for disaster relief, tutoring, and community care.',
    category: 'Human Welfare',
    extendedScope: [
      'Trained neighborhood volunteer brigades equipped for rapid monsoon, flood, and cold-wave response.',
      'Year-round after-school tutoring, elder check-in visits, and civic cleanliness scheduling.',
      'Clear code of conduct, safety orientation, and verifiable service documentation for student and civic volunteers.',
    ],
    engagementNote:
      'Apply to join the Bogura district volunteer roster or lead a specialized tutoring or relief squad.',
  },
  {
    id: 'obj-15',
    number: '15',
    title: 'Advocacy & Awareness Against Drugs',
    summary:
      'School prevention seminars, youth rehab subsidies, and recovery counseling.',
    category: 'Advocacy & Rights',
    extendedScope: [
      'Evidence-based prevention assemblies conducted in secondary schools, colleges, and youth clubs alongside guardians.',
      'Confidential treatment and rehabilitation fee subsidies for families unable to afford clinical recovery care.',
      'Long-term peer recovery counseling and vocational reintegration support to prevent relapse.',
    ],
    engagementNote:
      'Request a school awareness seminar or contribute discreetly to clinical rehabilitation grants.',
  },
  {
    id: 'obj-16',
    number: '16',
    title: 'Beyond Borders',
    summary:
      'International catastrophe relief dispatches, blankets, water filtration, and refugee aid.',
    category: 'Environment & Utility',
    extendedScope: [
      'Coordinated international humanitarian dispatches in compliance with diplomatic and relief-agency protocols.',
      'Emergency winter blankets, portable water-purification kits, and essential hygiene supplies for displaced populations.',
      'Cross-border refugee welfare assistance prioritizing maternal care, infant nutrition, and child protection.',
    ],
    engagementNote:
      'Support standby emergency relief stockpiles ready for verified international humanitarian dispatch.',
  },
  {
    id: 'obj-17',
    number: '17',
    title: 'Social Enterprise Development',
    summary:
      'Incubating rural women-led cooperatives and micro-enterprises.',
    category: 'Culture & Enterprise',
    extendedScope: [
      'Seed grants, bookkeeping mentorship, and cooperative governance training for rural women artisans and producers.',
      'Ethical market-linkage platforms connecting Bogura handcraft, agricultural, and textile collectives to fair buyers.',
      'Reinvestment of enterprise surpluses into local scholarships and community health reserves.',
    ],
    engagementNote:
      'Source products from women-led cooperatives or mentor early-stage rural micro-entrepreneurs.',
  },
  {
    id: 'obj-18',
    number: '18',
    title: 'Cultural Activities & Instrumental Training',
    summary:
      'Traditional folk music academies, instrument training, and heritage preservation.',
    category: 'Culture & Enterprise',
    extendedScope: [
      'Community academies preserving traditional Bangladeshi folk music, classical instruments, dotara, tabla, and bamboo flute.',
      'Archival documentation of regional oral histories, craft traditions, and northern Bengal performing arts.',
      'Seasonal open-air recitals giving young apprentices dignified stages and intergenerational mentorship.',
    ],
    engagementNote:
      'Sponsor musical instruments for rural academies or invite master folk artists for archival workshops.',
    image: '/src/assets/images/heritage_music_youth_1798263524818.jpg',
    imageCaption: 'Apprentices practicing traditional folk music with handcrafted instruments.',
  },
  {
    id: 'obj-19',
    number: '19',
    title: 'Sports, Physical Health & Wellness',
    summary:
      'Building vibrant neighborhood playgrounds, sponsoring rural sports academies, distributing athletic gear to youth, and organizing regular yoga, martial arts, and cardiovascular fitness camps that instill lifelong physical discipline and teamwork.',
    category: 'Culture & Enterprise',
    extendedScope: [
      'Rehabilitating safe, well-maintained neighborhood playgrounds accessible to boys, girls, and senior walkers alike.',
      'Sponsoring rural sports academies and distributing quality jerseys, footwear, footballs, and cricket gear to youth.',
      'Hosting regular neighborhood yoga, martial arts, and cardiovascular wellness camps to build lifelong discipline and teamwork.',
    ],
    engagementNote:
      'Sponsor youth athletic kits, playground turf restoration, or seasonal coaching camps in Bogura.',
    image: '/src/assets/images/sports_youth_bogura_1798263525183.jpg',
    imageCaption: 'Morning football practice and athletic conditioning on a shaded neighborhood field.',
  },
  {
    id: 'obj-20',
    number: '20',
    title: 'Human Rights & Legal Aid Framework',
    summary:
      'Operating dedicated pro-bono legal aid clinics where qualified advocates defend the rights of marginalized citizens, assist with civil documentation, educate communities on constitutional protections, and provide fair legal recourse without financial barriers.',
    category: 'Advocacy & Rights',
    extendedScope: [
      'Dedicated weekly pro-bono legal aid clinics staffed by enrolled advocates representing marginalized and low-income citizens.',
      'Hands-on assistance with civil birth registration, national ID corrections, land records, and family-law documentation.',
      'Plain-language constitutional rights clinics ensuring every citizen understands lawful protections and accessible judicial recourse.',
    ],
    engagementNote:
      'Volunteer pro-bono counsel as a licensed advocate or sponsor community legal-literacy handbooks.',
  },
];

export const FEATURED_PILLARS: FeaturedPillar[] = [
  {
    id: 'pillar-health',
    kicker: 'Objectives 02 & 05 · Care & Sanctuary',
    title: 'Community Healthcare & Vulnerable Care',
    deck: 'Mobile diagnostic clinics, subsidized essential pharmacies, emergency surgery sponsorships, and dignified assisted living for elders and orphaned children.',
    image: '/src/assets/images/healthcare_mobile_clinic_1798263523574.jpg',
    imageAlt: 'Physician checking an elderly villager’s blood pressure in a sunlit veranda clinic.',
    caption: 'Fig. 02 — Preventive geriatric and primary screening outreach pavilion.',
    linkedObjectiveIds: ['obj-02', 'obj-05'],
    tier: 'lead',
  },
  {
    id: 'pillar-water',
    kicker: 'Objectives 07 & 10 · Public Utility',
    title: 'Clean Water & Climate Resilience',
    deck: 'Solar-powered community water filtration stations, public sanitation hubs, and sustained native-species afforestation efforts.',
    image: '/src/assets/images/clean_water_solar_1798263522070.jpg',
    imageAlt: 'Clean water flowing from a modern solar-powered filtration tap in a green village courtyard.',
    caption: 'Fig. 03 — Solar-powered neighborhood drinking water filtration hub.',
    linkedObjectiveIds: ['obj-07', 'obj-10'],
    tier: 'secondary',
  },
  {
    id: 'pillar-culture',
    kicker: 'Objective 18 · Heritage & Arts',
    title: 'Folk Music & Instrumental Training',
    deck: 'Traditional folk music academies, instrument apprenticeships, and careful preservation of northern Bengal cultural heritage.',
    image: '/src/assets/images/heritage_music_youth_1798263524818.jpg',
    imageAlt: 'Wooden dotara and harmonium arranged on a woven jute mat during a folk music lesson.',
    caption: 'Fig. 04 — Traditional instrumental apprenticeship and heritage preservation.',
    linkedObjectiveIds: ['obj-18'],
    tier: 'secondary',
  },
  {
    id: 'pillar-sports',
    kicker: 'Objective 19 · Health & Discipline',
    title: 'Sports Academies & Youth Wellness',
    deck: 'Neighborhood playgrounds, rural sports academies, athletic gear distribution, yoga, martial arts, and cardiovascular fitness camps.',
    image: '/src/assets/images/sports_youth_bogura_1798263525183.jpg',
    imageAlt: 'Bangladeshi youth practicing morning football drills on a sunlit green field lined with trees.',
    caption: 'Fig. 05 — Morning football conditioning and neighborhood athletic discipline.',
    linkedObjectiveIds: ['obj-19'],
    tier: 'secondary',
  },
];

export const GOVERNANCE_PRINCIPLES = [
  {
    index: 'I',
    title: 'Transparency & Public Accountability',
    description:
      'Every trust fund, Waqf property, and relief disbursement is documented under double-entry bookkeeping and reviewed annually by independent chartered auditors.',
  },
  {
    index: 'II',
    title: 'Non-Discrimination',
    description:
      'Services across healthcare, scholarships, disaster relief, legal aid, and shelter are extended strictly by human need without regard to background, faith, gender identity, or affiliation.',
  },
  {
    index: 'III',
    title: 'Dignity in Service',
    description:
      'Food parcels, medical sponsorships, and legal defense are carried out privately and respectfully so recipients retain full personal honor and self-reliance.',
  },
  {
    index: 'IV',
    title: 'Collective Partnership',
    description:
      'Long-term progress relies on open non-monetary collaboration with educators, physicians, legal advocates, civic bodies, and international research faculties.',
  },
];
