import { defineField, defineType } from "sanity";

export const cert = defineType({
  name: "cert",
  title: "認證 Certificates",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "排序",
      description: "數字小的排前面",
      type: "number",
      initialValue: 1,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "title",
      title: "認證名稱",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "分類",
      description: "篩選按鈕會自動依分類產生，例如 NVIDIA_DLI / LANGUAGE / HARDWARE，也可以自創新分類",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "tagColor",
      title: "標籤顏色",
      description: "HEX 色碼：藍 #1d4ed8、橘 #b45309、綠 #166534",
      type: "string",
      initialValue: "#1d4ed8",
    }),
    defineField({
      name: "descEn",
      title: "描述（英文）",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "descZh",
      title: "描述（中文）",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "href",
      title: "驗證連結",
      description: "外部驗證網址（與下方 PDF 擇一填寫）",
      type: "url",
    }),
    defineField({
      name: "pdf",
      title: "PDF 文件",
      description: "上傳後按鈕會改為開啟預覽視窗（與上方連結擇一）",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "btnEn",
      title: "按鈕文字（英文）",
      type: "string",
      initialValue: "Verify Certificate →",
    }),
    defineField({
      name: "btnZh",
      title: "按鈕文字（中文）",
      type: "string",
      initialValue: "官方系統驗證 →",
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
    select: { title: "title", subtitle: "category" },
  },
});
