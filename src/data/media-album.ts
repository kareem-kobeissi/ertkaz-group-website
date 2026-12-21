export const mediaAlbumPath = "/images/news-media";

export const mediaGroups = [
  { id: "selected", size: 5, name: { en: "Selected images", ar: "صور مختارة" } },
  { id: "receptions", size: 4, name: { en: "Receptions", ar: "لقاءات واستقبالات" } },
  { id: "site-visits", size: 16, name: { en: "Site visits & meetings", ar: "زيارات ميدانية واجتماعات" } },
  { id: "teams", size: 16, name: { en: "Group photographs", ar: "صور جماعية" } },
  { id: "meetings", size: 39, name: { en: "Meetings & visits", ar: "اجتماعات وزيارات" } },
  { id: "events", size: 32, name: { en: "Events & gatherings", ar: "فعاليات ولقاءات" } },
] as const;

export const selectedCaptions = [
  { en: "A crew working on a factory floor", ar: "فريق يعمل داخل مصنع" },
  { en: "Two people shaking hands beside a flag", ar: "شخصان يتصافحان بجانب علم" },
  { en: "A second view of the handshake beside the flag", ar: "لقطة ثانية للمصافحة بجانب العلم" },
  { en: "A handshake during a meeting", ar: "مصافحة خلال اجتماع" },
  { en: "White logo on a blue background", ar: "شعار أبيض على خلفية زرقاء" },
] as const;

export const mediaCount = mediaGroups.reduce((total, group) => total + group.size, 0);
