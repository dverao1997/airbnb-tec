export type Locale = "es" | "en";

export type LocalizedText = {
  es: string;
  en: string;
};

export type ExternalLinkType = "maps" | "tel" | "url" | "copy";

export type ExternalLink = {
  type: ExternalLinkType;
  icon: string;
  label: LocalizedText;
  value: string;
};

export type InfoCard = {
  id: string;
  icon: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  body?: LocalizedText;
  pills?: LocalizedText[];
  image?: string;
  actions: ExternalLink[];
};

export type SubModule = {
  id: string;
  title: LocalizedText;
  focus?: LocalizedText;
  cards: InfoCard[];
};

export type ModuleId = "alojamiento" | "barrio" | "ciudad";

export type ContentModule = {
  id: ModuleId;
  title: LocalizedText;
  icon: string;
  submodules: SubModule[];
};
