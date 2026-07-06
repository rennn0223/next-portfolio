import { defineField, defineType } from "sanity";

export const timelineEvent = defineType({
  name: "timelineEvent",
  title: "時間軸事件 Timeline",
  type: "document",
  fields: [
    defineField({
      name: "sortDate",
      title: "排序日期",
      description: "只用來排序（新的排前面），訪客不會看到",
      type: "date",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "date",
      title: "顯示日期",
      description: "網站上顯示的文字，例如 2026.06.30 或 2026.01 — 2026.02",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleEn",
      title: "標題（英文）",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleZh",
      title: "標題（中文）",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "descEn",
      title: "描述（英文）",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "descZh",
      title: "描述（中文）",
      type: "text",
      rows: 3,
    }),
  ],
  orderings: [
    {
      title: "新 → 舊",
      name: "dateDesc",
      by: [{ field: "sortDate", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "titleZh", subtitle: "date" },
  },
});
