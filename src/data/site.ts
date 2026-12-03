// Real client channels only (veon/client.json: company.contacts, geography, socials).
export const phones = [
  { href: "tel:+380951500551", label: "+38 (095) 150-05-51", short: "095 150-05-51" },
  { href: "tel:+380671500551", label: "+38 (067) 150-05-51", short: "067 150-05-51" },
] as const;

export const telegram = { href: "https://t.me/NSDGroup_bot", label: "@NSDGroup_bot" } as const;
export const email = { href: "mailto:info@nsdgroup.com.ua", label: "info@nsdgroup.com.ua" } as const;

export const address = {
  street: "вул. Радистів, 34-р",
  city: "Київ",
  postal: "02000",
  hours: "9:00–18:00",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Радистів, 34-р, Київ, 02000"),
} as const;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/nsdgroup.com.ua_/" },
  { name: "Facebook", href: "https://www.facebook.com/NSDgroup.com.ua/" },
  { name: "TikTok", href: "https://www.tiktok.com/@nsdgroup_com_ua" },
  { name: "YouTube", href: "https://www.youtube.com/@NsdGroupUA" },
] as const;

export const nav = [
  { href: "#napriamy", label: "Послуги" },
  { href: "#obiekty", label: "Об’єкти" },
  { href: "#yak-pratsiuiemo", label: "Як ми працюємо" },
  { href: "#vartist", label: "Вартість" },
  { href: "#pro-kompaniiu", label: "Про компанію" },
  { href: "#kontakty", label: "Контакти" },
] as const;

export const SOON = "Розділ у розробці";
