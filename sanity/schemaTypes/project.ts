import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "專案 Projects",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "排序",
      description: "數字小的排前面（1 = 第一張卡片，首頁只會顯示前 3 張）",
      type: "number",
      initialValue: 1,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleEn",
      title: "專案名稱（英文）",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleZh",
      title: "專案名稱（中文）",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "descEn",
      title: "卡片短描述（英文）",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "descZh",
      title: "卡片短描述（中文）",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "moreEn",
      title: "完整說明（英文）",
      description: "點「Read More」後展開的內容",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "moreZh",
      title: "完整說明（中文）",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "tags",
      title: "標籤",
      description: "例如 ROS2、AI AGENT、ISAAC SIM",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "image",
      title: "封面圖片",
      description: "不放的話卡片會以斜體標題文字呈現",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "pdf",
      title: "PDF 文件（選填）",
      description: "放了會多一顆「View PDF」按鈕",
      type: "file",
      options: { accept: "application/pdf" },
    }),
  ],
  orderings: [
    {
      title: "排序（小 → 大）",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "titleZh", subtitle: "titleEn", media: "image" },
  },
});
