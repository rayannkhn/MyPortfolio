import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "AroundFAST",
    href: "/projects",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    image: {
      LIGHT: "/images/projects/aroundfast.png",
      DARK: "/images/projects/aroundfast.png",
    },
  },
  {
    index: 1,
    title: "SAILAB",
    href: "/projects",
    tags: ["Flutter", "Riverpod", "Supabase", "Twilio"],
    image: {
      LIGHT: "/images/projects/sailab.png",
      DARK: "/images/projects/sailab.png",
    },
  },
  {
    index: 2,
    title: "Aura File Organizer",
    href: "/projects",
    tags: ["Python", "Machine Learning", "PyQt5"],
    image: {
      LIGHT: "/images/projects/aura.png",
      DARK: "/images/projects/aura.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "AroundFAST",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/aroundfast.png",
    ],
    description:
      "Cross-platform mobile app that lets university students across Pakistan search, filter, and review nearby hostels with real-time listings.",
    sourceCodeHref: "https://github.com/rayannkhn/AroundFast_v2.git",
    liveWebsiteHref: "https://aroundfast.vercel.app",
  },
  {
    name: "SAILAB - Flood Warning System",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/sailab.png",
    ],
    description:
      "Flood monitoring app pulling live river discharge data, automating emergency alerts via SMS and voice calls in multiple languages.",
    sourceCodeHref: "https://github.com/rayannkhn/sailab-app.git",
    liveWebsiteHref: "https://sailabpak.vercel.app/",
  },
  {
    name: "Aura File Organizer",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/aura.png",
    ],
    description:
      "Desktop AI app running a 7-stage ML pipeline to organize files using K-Means, KNN, A*, and Isolation Forest. Learns from user decisions.",
    sourceCodeHref: "",
    liveWebsiteHref: "https://linuxfileorganizer.netlify.app/",
  },
  {
    name: "Fake Financial Receipt Detection",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/receipt_detection.png",
    ],
    description:
      "Pipeline detecting forged financial receipts combining OpenCV pixel-level tampering detection and trained ML classifier on receipt data.",
    sourceCodeHref: "",
    liveWebsiteHref: "",
  },
  {
    name: "ReceiptZero",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/receiptzero.png",
    ],
    description:
      "Paperless receipt platform using QR codes and WhatsApp Business API. Currently in development for Pakistani pharmacies.",
    sourceCodeHref: "",
    liveWebsiteHref: "",
  }
];
