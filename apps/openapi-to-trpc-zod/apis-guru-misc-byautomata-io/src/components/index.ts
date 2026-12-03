import * as z from 'zod'

export const ArticleSchema = z.object({
  link: z.string().exactOptional(),
  pubdate: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type ArticleSchema = z.infer<typeof ArticleSchema>

export const ContentProCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type ContentProCompanySchema = z.infer<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = z.object({
  description: z.array(z.string()).exactOptional(),
  text: z.array(z.string()).exactOptional(),
  title: z.array(z.string()).exactOptional(),
})

export type ContentProSnippetsSchema = z.infer<typeof ContentProSnippetsSchema>

export const InputCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  country: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type InputCompanySchema = z.infer<typeof InputCompanySchema>

export const SimilarCompanySchema = z.object({
  companyName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  title: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type SimilarCompanySchema = z.infer<typeof SimilarCompanySchema>

export const SnippetSchema = z.object({
  description: z.array(z.string()).exactOptional(),
  text: z.array(z.string()).exactOptional(),
  title: z.array(z.string()).exactOptional(),
})

export type SnippetSchema = z.infer<typeof SnippetSchema>

export const SimilarCompanySearchSchema = z.object({
  companyName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  employee: z.string().exactOptional(),
  industry: z.string().exactOptional(),
  linkedin: z.string().exactOptional(),
  snippets: z.array(SnippetSchema).exactOptional(),
  title: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type SimilarCompanySearchSchema = z.infer<typeof SimilarCompanySearchSchema>
