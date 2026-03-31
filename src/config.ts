export const SITE = {
  website: "https://the-leaky-bit-bucket.vercel.app/",
  author: "Maciej Kalisiak",
  desc: "A bit bucket for random thoughts.",
  title: "The Leaky Bit Bucket",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  profile: "https://github.com/maciekk", // Your GitHub or LinkedIn URL
  editPost: {
    enabled: true,
    text: "Edit page",
    url: "https://github.com/maciekk/the-leaky-bit-bucket/edit/main/src/content/blog",
    appendPackageJson: false,
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "America/Toronto",
} as const;
