// Use the same URL segments for links, static routes and the sitemap.
export const districtNames = {
  adalar: "Adalar",
  arnavutkoy: "Arnavutköy",
  atasehir: "Ataşehir",
  avcilar: "Avcılar",
  bagcilar: "Bağcılar",
  bahcelievler: "Bahçelievler",
  bakirkoy: "Bakırköy",
  basaksehir: "Başakşehir",
  bayrampasa: "Bayrampaşa",
  besiktas: "Beşiktaş",
  beykoz: "Beykoz",
  beylikduzu: "Beylikdüzü",
  beyoglu: "Beyoğlu",
  buyukcekmece: "Büyükçekmece",
  catalca: "Çatalca",
  cekmekoy: "Çekmeköy",
  esenler: "Esenler",
  esenyurt: "Esenyurt",
  eyupsultan: "Eyüpsultan",
  fatih: "Fatih",
  gaziosmanpasa: "Gaziosmanpaşa",
  gungoren: "Güngören",
  kadikoy: "Kadıköy",
  kagithane: "Kağıthane",
  kartal: "Kartal",
  kucukcekmece: "Küçükçekmece",
  maltepe: "Maltepe",
  pendik: "Pendik",
  sancaktepe: "Sancaktepe",
  sariyer: "Sarıyer",
  silivri: "Silivri",
  sultanbeyli: "Sultanbeyli",
  sultangazi: "Sultangazi",
  sile: "Şile",
  sisli: "Şişli",
  tuzla: "Tuzla",
  umraniye: "Ümraniye",
  uskudar: "Üsküdar",
  zeytinburnu: "Zeytinburnu",
} as const;

export const districtServices = {
  "evde-hemsire": {
    title: "Evde Hemşire Hizmeti",
    short: "Evde Hemşire",
  },
  "evde-serum": {
    title: "Evde Serum Hizmeti",
    short: "Evde Serum",
  },
  pansuman: {
    title: "Pansuman Hizmeti",
    short: "Pansuman",
  },
  "kan-alma": {
    title: "Evde Kan Alma",
    short: "Kan Alma",
  },
  "yasli-bakimi": {
    title: "Yaşlı Bakımı",
    short: "Yaşlı Bakımı",
  },
  "hasta-bakimi": {
    title: "Hasta Bakımı",
    short: "Hasta Bakımı",
  },
} as const;

export type DistrictSlug = keyof typeof districtNames;
export type DistrictService = keyof typeof districtServices;

export const districtSlugs = Object.keys(districtNames) as DistrictSlug[];
export const serviceSlugs = Object.keys(districtServices) as DistrictService[];

export function isDistrict(value: string): value is DistrictSlug {
  return Object.hasOwn(districtNames, value);
}

export function isService(value: string): value is DistrictService {
  return Object.hasOwn(districtServices, value);
}
