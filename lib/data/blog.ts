/**
 * Blog articles — plain-language write-ups of recent hantavirus cases and
 * research. Each article is stored as structured blocks so it can be edited
 * without touching any page code.
 *
 * Editorial rules:
 *   - Every factual claim must be traceable to a link in `sources`.
 *   - Where reports disagree, say so in the text rather than picking one.
 *   - No personal details about patients beyond what officials published.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite: string }
  | { type: "callout"; title: string; text: string };

export interface BlogSource {
  org: string;
  title: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** One- or two-sentence summary used on the index page and in search results. */
  description: string;
  /** ISO date (YYYY-MM-DD) the article was published on this site. */
  publishedAt: string;
  /** ISO date of the last substantive edit, if any. */
  updatedAt?: string;
  category: "Outbreak" | "Research" | "United States" | "South America";
  readMinutes: number;
  /** Short at-a-glance facts shown in a box at the top of the article. */
  keyFacts: { label: string; value: string }[];
  body: BlogBlock[];
  sources: BlogSource[];
  /** Internal site pages worth linking from the article. */
  related?: { label: string; href: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "mv-hondius-hantavirus-outbreak-declared-over",
    title:
      "The MV Hondius hantavirus outbreak is over: what happened, in numbers",
    description:
      "WHO declared the cruise-ship Andes hantavirus outbreak over on 2 July 2026. Final toll: 13 cases and 3 deaths, with no new cases after 25 May. Here is the full story in plain language.",
    publishedAt: "2026-12-11",
    category: "Outbreak",
    readMinutes: 5,
    keyFacts: [
      { label: "Total cases", value: "13 (12 confirmed, 1 probable)" },
      { label: "Deaths", value: "3" },
      { label: "Virus", value: "Andes hantavirus" },
      { label: "Last new case", value: "25 May 2026" },
      { label: "Declared over", value: "2 July 2026 (WHO)" },
    ],
    body: [
      {
        type: "p",
        text: "On 2 July 2026, the World Health Organization (WHO) declared that the hantavirus outbreak linked to the expedition cruise ship MV Hondius was over. It ended the year's most closely watched hantavirus event: a cluster of 13 cases and three deaths that led to contact tracing on several continents.",
      },
      { type: "h2", text: "How it started" },
      {
        type: "p",
        text: "The MV Hondius left Ushuaia, Argentina, around 1 April 2026 on a South Atlantic expedition voyage. According to WHO, the first passenger to fall ill developed fever, headache and mild diarrhoea on 6 April while on board. Reports say that passenger died at sea about five days later. More passengers became ill over the following weeks, and the cases were confirmed as Andes virus, a type of hantavirus found in Argentina and Chile.",
      },
      {
        type: "p",
        text: "That detail mattered. Most hantaviruses only infect people who breathe in dust from rodent droppings or urine. Andes virus is the only hantavirus known to spread from person to person, so a cluster on a ship full of people from many countries needed a fast international response.",
      },
      { type: "h2", text: "The response" },
      {
        type: "p",
        text: "In early May the ship reached Tenerife in Spain's Canary Islands, where passengers and crew disembarked under public-health supervision and were sent home. Health agencies including WHO, the U.S. CDC, the European Centre for Disease Prevention and Control (ECDC), PAHO and Africa CDC then traced and monitored everyone who might have been exposed.",
      },
      {
        type: "p",
        text: "Because Andes virus can take up to six weeks to cause symptoms, close contacts were followed for 42 days. Published reports put the number of people traced at more than 600, across more than 30 countries and territories. Every confirmed case was someone who had travelled on the ship.",
      },
      { type: "h2", text: "The final numbers" },
      {
        type: "ul",
        items: [
          "13 cases in total. In its final count WHO listed 12 as laboratory-confirmed and 1 as probable.",
          "3 deaths, roughly 1 in 4 of the people infected.",
          "The last new case was reported on 25 May 2026.",
          "The U.S. CDC formally ended its response on 24 June 2026.",
          "WHO declared the outbreak over on 2 July 2026, once the last close contact finished quarantine and tested negative.",
        ],
      },
      {
        type: "quote",
        text: "Today, the final contact of a person exposed to hantavirus on the cruise ship MV Hondius completed their quarantine period, tested negative and returned home. We are therefore very pleased to say that WHO considers the outbreak of hantavirus over.",
        cite: "Dr Tedros Adhanom Ghebreyesus, WHO Director-General, 2 July 2026",
      },
      { type: "h2", text: "Why the numbers changed along the way" },
      {
        type: "p",
        text: "If you followed the outbreak in May, you may remember different totals. Early counts mixed suspected and confirmed cases, and patients were reclassified as test results came back. By late May WHO counted 11 confirmed and 2 probable cases. In its closing update it moved one probable case to confirmed, giving 12 confirmed and 1 probable. The total of 13 and the three deaths did not change.",
      },
      {
        type: "callout",
        title: "What this means for you",
        text: "The outbreak is over and no new cases have been linked to the ship since 25 May. Andes virus is still found naturally in parts of Argentina and Chile. If you travel to rural areas there, avoid contact with rodents and their nests, and see a doctor if you develop fever and breathing problems within six weeks of returning.",
      },
    ],
    sources: [
      {
        org: "World Health Organization",
        title: "Disease Outbreak News: Hantavirus outbreak linked to cruise ship travel",
        url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON604",
      },
      {
        org: "World Health Organization",
        title: "Disease Outbreak News: Hantavirus cluster linked to cruise ship travel",
        url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON599",
      },
      {
        org: "U.S. CDC",
        title: "HAN Health Advisory: 2026 Multi-country Hantavirus Cluster Linked to Cruise Ship",
        url: "https://www.cdc.gov/han/php/notices/han00528.html",
      },
      {
        org: "Live Science",
        title: "The hantavirus outbreak is over, with a toll of 13 cases and three deaths",
        url: "https://www.livescience.com/health/viruses-infections-disease/the-hantavirus-outbreak-is-over-who-declares",
      },
      {
        org: "RTÉ News",
        title: "Outbreak of hantavirus on cruise ship in April declared over",
        url: "https://www.rte.ie/news/world/2026/0702/1581474-hantavirus-cruise-ship/",
      },
      {
        org: "European Commission",
        title: "Hantavirus outbreak 2026",
        url: "https://health.ec.europa.eu/health-security-and-infectious-diseases/crisis-management/hantavirus-outbreak-2026_en",
      },
    ],
    related: [
      { label: "MV Hondius outbreak tracker", href: "/outbreaks/mv-hondius" },
    ],
  },

  {
    slug: "hondius-genome-studies-confirm-person-to-person-spread",
    title:
      "New genome studies confirm the cruise-ship hantavirus spread from person to person",
    description:
      "Two studies published in Science in November 2026 traced the MV Hondius outbreak to a single rodent-to-human spillover in Argentine Patagonia, followed by person-to-person spread on board.",
    publishedAt: "2026-12-11",
    category: "Research",
    readMinutes: 4,
    keyFacts: [
      { label: "Published", value: "Mid-November 2026, journal Science" },
      { label: "Cases sequenced", value: "10 of the 13" },
      { label: "Origin", value: "Natural Andes virus lineage, northern Patagonia" },
      { label: "Spread", value: "1 rodent spillover, then person to person" },
    ],
    body: [
      {
        type: "p",
        text: "Months after the MV Hondius outbreak ended, scientists have published the most detailed account yet of how it unfolded. Two studies in the journal Science, released in mid-November 2026, used the virus's genetic code to answer two questions: where did it come from, and how did it spread on board?",
      },
      { type: "h2", text: "One spillover, then person to person" },
      {
        type: "p",
        text: "A team from the University of Geneva and Geneva University Hospitals (HUG) read the virus's genetic code from 10 of the 13 people who were infected. The samples were almost identical to each other. Combined with when each person got sick and who they had been in contact with, the researchers concluded that the outbreak began with one infection picked up on land, from a rodent, followed by spread between passengers on the ship.",
      },
      {
        type: "p",
        text: "In other words, there was no hidden rodent problem on the ship and no repeated exposures on shore excursions. One person brought the virus aboard, and it passed between people from there. That fits what was already known about Andes virus: it is the only hantavirus with documented person-to-person spread, usually through close, prolonged contact.",
      },
      { type: "h2", text: "Traced back to Patagonia" },
      {
        type: "p",
        text: "The second study looked at the virus's family tree. It found that the outbreak strain belongs to an Andes virus lineage that has circulated in northern Patagonia for a long time. Its closest known relatives were viruses from around Villa Meliquina in Argentina's Neuquén province, where two brothers developed hantavirus pulmonary syndrome in 2018.",
      },
      { type: "h2", text: "Putting rumours to rest" },
      {
        type: "p",
        text: "During the outbreak, social media posts suggested the virus might be man-made or unusually mutated. The researchers found no support for that. The outbreak virus matched natural Andes virus lineages from Argentine Patagonia. European health authorities likewise report no sign that it spreads more easily or causes more severe illness than other Andes viruses.",
      },
      {
        type: "callout",
        title: "Why this research matters",
        text: "Knowing the outbreak came from a single spillover, rather than a contaminated ship or a new, more dangerous strain, helps health agencies plan for the future. The lessons are to treat any Andes virus case in a group setting as a possible person-to-person risk, isolate early, and follow contacts for the full six-week incubation window.",
      },
      {
        type: "p",
        text: "Note: this summary is based on the researchers' press releases and science-news coverage of the two papers. For full methods and data, see the original articles in Science linked below.",
      },
    ],
    sources: [
      {
        org: "Science",
        title: "Hantavirus pulmonary syndrome outbreak linked to cruise ship travel in April–May 2026",
        url: "https://www.science.org/doi/10.1126/science.aej1376",
      },
      {
        org: "Science",
        title: "Long-term local circulation of an Andes virus lineage in northern Patagonia is linked to the M/V Hondius outbreak",
        url: "https://www.science.org/doi/10.1126/science.aej1679",
      },
      {
        org: "Geneva University Hospitals (HUG)",
        title: "Hantavirus on board the M/V Hondius: human-to-human transmission confirmed",
        url: "https://www.hug.ch/en/medias/press-release/hantavirus-board-mv-hondius-human-human-transmission-confirmed",
      },
      {
        org: "EurekAlert!",
        title: "Two studies reveal how Andes virus spread aboard cruise ship and trace its genetic history to Patagonia",
        url: "https://www.eurekalert.org/news-releases/1153104",
      },
      {
        org: "Medical Xpress",
        title: "Human-to-human hantavirus spread confirmed on cruise ship",
        url: "https://medicalxpress.com/news/2026-11-human-hantavirus-cruise-ship.html",
      },
      {
        org: "European Commission",
        title: "Hantavirus outbreak 2026",
        url: "https://health.ec.europa.eu/health-security-and-infectious-diseases/crisis-management/hantavirus-outbreak-2026_en",
      },
    ],
    related: [
      { label: "MV Hondius outbreak tracker", href: "/outbreaks/mv-hondius" },
      { label: "Hantavirus in Argentina", href: "/c/arg" },
    ],
  },

  {
    slug: "colorado-arizona-sin-nombre-hantavirus-deaths-2026",
    title:
      "Hantavirus deaths in Colorado and Arizona show the everyday risk at home",
    description:
      "While the world watched the cruise ship, Colorado and Arizona each reported a fatal Sin Nombre hantavirus case in spring 2026. Neither was linked to the ship. Here is what happened and how to protect yourself.",
    publishedAt: "2026-12-11",
    category: "United States",
    readMinutes: 5,
    keyFacts: [
      { label: "Colorado", value: "Douglas County adult, reported 18 May 2026" },
      { label: "Arizona", value: "Mohave County resident, reported 1 June 2026" },
      { label: "Virus", value: "Sin Nombre (carried by deer mice)" },
      { label: "Link to cruise ship", value: "None" },
    ],
    body: [
      {
        type: "p",
        text: "Hantavirus made international headlines in May 2026 because of the MV Hondius cruise ship. Meanwhile, two U.S. states quietly recorded deaths from a different, home-grown hantavirus. These cases are a reminder that in North America the main risk comes from mice in our own sheds, cabins and garages, not from cruise ships.",
      },
      { type: "h2", text: "Colorado: first hantavirus death since 2024" },
      {
        type: "p",
        text: "On 18 May 2026, health officials announced that an adult in Douglas County, south of Denver, had died of hantavirus. It was Colorado's first hantavirus death since 2024. The case was caused by Sin Nombre virus, the most common hantavirus in the United States, which is carried by the deer mouse.",
      },
      {
        type: "p",
        text: "The state epidemiologist said there was no Colorado connection to the cruise-ship outbreak, and Douglas County Health Department said the risk to the general public remained low. Officials noted that Colorado sees most hantavirus cases in spring and summer, when people clean out spaces where mice have been nesting.",
      },
      { type: "h2", text: "Arizona: first death of 2026" },
      {
        type: "p",
        text: "On 1 June 2026, the Mohave County Department of Public Health and the Arizona Department of Health Services confirmed that a county resident in the Kingman area had died of hantavirus pulmonary syndrome. It was Arizona's first hantavirus death of the year. Tests identified Sin Nombre virus, and officials said the death was not related to the cruise ship. They were unable to determine exactly where the person was exposed.",
      },
      {
        type: "p",
        text: "Hantavirus is rare in Arizona, but serious when it happens. The state averages about 3.5 cases a year, and four people died of the disease in each of 2024 and 2025.",
      },
      { type: "h2", text: "Other U.S. reports in May" },
      {
        type: "p",
        text: "The cruise-ship news led to closer attention, and several states looked into possible cases. In Illinois, a Winnebago County resident was investigated after cleaning a home with rodent droppings. By 18 May the Illinois Department of Public Health said the person was no longer considered a potential case. Health officials in Washington State and upstate New York also looked into locally acquired cases unrelated to the ship. The U.S. CDC reminded clinicians that Andes virus is the only hantavirus known to spread between people. Sin Nombre virus does not.",
      },
      { type: "h2", text: "How people catch Sin Nombre virus" },
      {
        type: "p",
        text: "You catch it by breathing in tiny particles from the urine, droppings or nesting material of infected deer mice. This usually happens while sweeping or cleaning a closed-up cabin, barn, shed or garage. It does not spread from person to person. Early symptoms look like the flu (fever, tiredness, muscle aches) and can quickly turn into serious breathing problems.",
      },
      {
        type: "callout",
        title: "Cleaning up after mice safely",
        text: "Open doors and windows and air the space out for at least 30 minutes. Wear rubber or plastic gloves. Do not sweep or vacuum droppings, as this sends particles into the air. Instead, soak droppings and nests with a disinfectant or a bleach solution (1 part bleach to 10 parts water), wait 5 minutes, then wipe up with paper towels and throw them away. Seal gaps where mice can get in. If you get a fever or shortness of breath within six weeks of cleaning up after rodents, see a doctor and mention the exposure.",
      },
    ],
    sources: [
      {
        org: "Colorado Public Radio",
        title: "Douglas County adult dies from hantavirus, health officials say there's no link to cruise ship outbreak",
        url: "https://www.cpr.org/2026/05/18/douglas-county-hantavirus-death/",
      },
      {
        org: "The Colorado Sun",
        title: "Colorado reports hantavirus death unrelated to cruise ship outbreak",
        url: "https://coloradosun.com/2026/05/18/colorado-hantavirus-death-cruise-ship/",
      },
      {
        org: "Mohave County",
        title: "Mohave County Department of Public Health Confirms First Sin Nombre Hantavirus Death",
        url: "https://mohave.gov/news-notices/posts/mohave-county-department-of-public-health-confirms-first-sin-nombre-hantavirus-death/",
      },
      {
        org: "KJZZ",
        title: "Mohave County reports hantavirus death unrelated to recent cruise ship cases",
        url: "https://www.kjzz.org/science/2026-06-01/mohave-county-reports-hantavirus-death-unrelated-to-recent-cruise-ship-cases",
      },
      {
        org: "Illinois Department of Public Health",
        title: "IDPH Update on Hantavirus",
        url: "https://dph.illinois.gov/resource-center/news/2026/may/idph-update-on-hantavirus.html",
      },
      {
        org: "U.S. CDC",
        title: "HAN Health Update: 2026 Hantavirus Outbreak — Testing for Potential Infection",
        url: "https://www.cdc.gov/han/php/notices/han00529.html",
      },
      {
        org: "U.S. CDC",
        title: "Hantavirus: About, prevention and cleanup",
        url: "https://www.cdc.gov/hantavirus/",
      },
    ],
    related: [{ label: "Hantavirus in the United States", href: "/c/usa" }],
  },

  {
    slug: "argentina-hantavirus-season-2025-2026-record-fatality",
    title:
      "Argentina's 2025–26 hantavirus season had its highest death rate since records began",
    description:
      "Argentina confirmed more than 100 hantavirus cases in the 2025–26 season, and about one in three patients died, the highest case-fatality rate in its national series dating back to 2018.",
    publishedAt: "2026-12-11",
    category: "South America",
    readMinutes: 4,
    keyFacts: [
      { label: "Confirmed cases", value: "108 (to epi week 22, 2026)" },
      { label: "Deaths", value: "36" },
      { label: "Fatality rate", value: "≈33%, highest since 2018" },
      { label: "Previous season", value: "21.9% fatality rate" },
    ],
    body: [
      {
        type: "p",
        text: "The cruise ship that carried Andes virus across the Atlantic set sail from Argentina, and the country was having an unusually bad hantavirus season at the time. National surveillance data show more cases than usual in 2025–26, and a much higher share of patients died.",
      },
      { type: "h2", text: "The numbers" },
      {
        type: "p",
        text: "Argentina counts hantavirus by season, from early July to the following June (epidemiological week 27 of one year to week 26 of the next). By week 17 of 2026, the National Epidemiological Bulletin (Boletín Epidemiológico Nacional) had recorded 102 confirmed cases and 33 deaths for the season. A later report, through week 22, put the count at 108 confirmed cases and 36 deaths, a case-fatality rate of 33.3%.",
      },
      {
        type: "p",
        text: "That is the highest fatality rate since the national series began in 2018. The 2024–25 season's rate was 21.9%. Some later reports cite 112 cases and 38 deaths for the full season. We have not been able to confirm that figure against an official bulletin, so we use the week-22 numbers above.",
      },
      { type: "h2", text: "Where the cases were" },
      {
        type: "ul",
        items: [
          "Central region: about 54% of the country's cases, with Buenos Aires province reporting the most.",
          "Northwest (NOA): Salta province accounted for most of the region's cases.",
          "South (Patagonia): fewer cases, but this is where the Andes virus lineage behind the cruise-ship outbreak circulates.",
        ],
      },
      {
        type: "p",
        text: "Health officials stressed that the rise was not a single outbreak. The cases were spread across the country's established hantavirus areas, each with its own rodent hosts.",
      },
      { type: "h2", text: "Why was the death rate so high?" },
      {
        type: "p",
        text: "Officials have not given a single explanation, and the bulletin does not attribute the rise to any one cause. Hantavirus pulmonary syndrome can get worse very quickly, so outcomes depend heavily on how soon patients reach intensive care. A higher share of deaths can reflect late diagnosis as well as how severe the virus is. We will update this article if Argentina's health ministry publishes an analysis.",
      },
      {
        type: "callout",
        title: "Travelling to Argentina or Chile?",
        text: "The risk to tourists is low, but it is real in rural and wooded areas. Do not sleep on the ground in areas with rodent activity, store food in sealed containers, air out closed cabins before using them, and see a doctor promptly if you develop fever and breathing problems within six weeks of your trip. Tell them where you have been.",
      },
    ],
    sources: [
      {
        org: "Argentina Ministerio de Salud",
        title: "Boletín Epidemiológico Nacional — weekly updates",
        url: "https://www.argentina.gob.ar/noticias/actualizacion-del-boletin-epidemiologico-nacional-de-la-semana-ndeg-19",
      },
      {
        org: "El Heraldo",
        title: "Hantavirus en Argentina: la letalidad alcanzó un récord histórico en la temporada 2025-2026",
        url: "https://www.elheraldo.com.ar/noticias/salud/hantavirus-en-argentina-la-letalidad-alcanzo-un-record-historico-en-la-temporada-2025-2026",
      },
      {
        org: "ConsultorSalud",
        title: "Hantavirosis en Argentina: 33,3% de letalidad en 2025-2026",
        url: "https://consultorsalud.com/hantavirosis-argentina-letalidad-2025-2026/",
      },
      {
        org: "Los Andes",
        title: "Hantavirus en Argentina: se confirmaron 112 casos y hay dos regiones bajo la lupa",
        url: "https://www.losandes.com.ar/sociedad/hantavirus-argentina-se-confirmaron-112-casos-y-hay-dos-regiones-la-lupa-n6011010",
      },
      {
        org: "Infobae",
        title: "Alerta por hantavirus: los casos entre julio y diciembre de 2025 alcanzaron el umbral crítico en Argentina",
        url: "https://www.infobae.com/salud/2026/01/13/alerta-por-hantavirus-los-casos-entre-julio-y-diciembre-de-2025-alcanzaron-el-umbral-critico-en-argentina/",
      },
      {
        org: "WLRN / NPR",
        title: "Hantavirus is on the rise in Argentina, where a stricken cruise ship began its journey",
        url: "https://www.wlrn.org/light/americas/2026-05-06/hantavirus-is-on-the-rise-in-argentina-where-a-stricken-cruise-ship-began-its-journey",
      },
    ],
    related: [
      { label: "Hantavirus in Argentina", href: "/c/arg" },
      { label: "Hantavirus in Chile", href: "/c/chl" },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Newest first. */
export function sortedPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0
  );
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
