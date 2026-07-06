import { createClient } from "next-sanity";
import { projectId, dataset, apiVersion } from "@/sanity/env";
import {
  TIMELINE_EVENTS,
  PROJECTS,
  CERTS,
  type TimelineEvent,
  type Project,
  type Cert,
} from "./data";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

// Revalidate CMS content every 60s — publish in Studio and the site
// updates within a minute, no redeploy needed.
const FETCH_OPTS = { next: { revalidate: 60 } };

interface SanityTimelineEvent {
  date: string;
  titleEn?: string;
  titleZh?: string;
  descEn?: string;
  descZh?: string;
}

export async function getTimelineEvents(): Promise<TimelineEvent[]> {
  try {
    const docs = await client.fetch<SanityTimelineEvent[]>(
      `*[_type == "timelineEvent"] | order(sortDate desc) {
        date, titleEn, titleZh, descEn, descZh
      }`,
      {},
      FETCH_OPTS
    );
    if (!docs?.length) return TIMELINE_EVENTS;
    return docs.map((d) => ({
      date: d.date,
      en: { title: d.titleEn ?? "", desc: d.descEn ?? "" },
      zh: { title: d.titleZh ?? "", desc: d.descZh ?? "" },
    }));
  } catch {
    return TIMELINE_EVENTS;
  }
}

interface SanityProject {
  titleEn?: string;
  titleZh?: string;
  descEn?: string;
  descZh?: string;
  moreEn?: string;
  moreZh?: string;
  tags?: string[];
  imageUrl?: string;
  pdfUrl?: string;
}

export async function getProjects(): Promise<Project[]> {
  try {
    const docs = await client.fetch<SanityProject[]>(
      `*[_type == "project"] | order(order asc) {
        titleEn, titleZh, descEn, descZh, moreEn, moreZh, tags,
        "imageUrl": image.asset->url,
        "pdfUrl": pdf.asset->url
      }`,
      {},
      FETCH_OPTS
    );
    if (!docs?.length) return PROJECTS;
    return docs.map((d) => ({
      image: d.imageUrl || undefined,
      tags: d.tags ?? [],
      en: { title: d.titleEn ?? "", desc: d.descEn ?? "", more: d.moreEn ?? "" },
      zh: { title: d.titleZh ?? "", desc: d.descZh ?? "", more: d.moreZh ?? "" },
      pdf: d.pdfUrl || undefined,
    }));
  } catch {
    return PROJECTS;
  }
}

interface SanityCert {
  title: string;
  category?: string;
  tagColor?: string;
  descEn?: string;
  descZh?: string;
  href?: string;
  pdfUrl?: string;
  btnEn?: string;
  btnZh?: string;
}

export async function getCerts(): Promise<Cert[]> {
  try {
    const docs = await client.fetch<SanityCert[]>(
      `*[_type == "cert"] | order(order asc) {
        title, category, tagColor, descEn, descZh, href, btnEn, btnZh,
        "pdfUrl": pdf.asset->url
      }`,
      {},
      FETCH_OPTS
    );
    if (!docs?.length) return CERTS;
    return docs.map((d) => {
      const isPreview = !!d.pdfUrl && !d.href;
      return {
        category: d.category ?? "OTHER",
        tag: d.category ?? "OTHER",
        tagColor: d.tagColor || "#1d4ed8",
        title: d.title,
        en: d.descEn ?? "",
        zh: d.descZh ?? "",
        href: d.href || undefined,
        image: d.pdfUrl || undefined,
        btnEn: d.btnEn || (isPreview ? "Preview Document →" : "Verify Certificate →"),
        btnZh: d.btnZh || (isPreview ? "預覽授權文件 →" : "官方系統驗證 →"),
        type: isPreview ? ("preview" as const) : ("link" as const),
      };
    });
  } catch {
    return CERTS;
  }
}
