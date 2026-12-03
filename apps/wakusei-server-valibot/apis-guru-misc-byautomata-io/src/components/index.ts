import * as v from 'valibot'

export const ArticleSchema = v.partial(
  v.object({ link: v.string(), pubdate: v.string(), title: v.string() }),
)

export type ArticleSchema = v.InferOutput<typeof ArticleSchema>

export const ContentProCompanySchema = v.partial(
  v.object({
    companyName: v.string(),
    description: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type ContentProCompanySchema = v.InferOutput<typeof ContentProCompanySchema>

export const ContentProSnippetsSchema = v.partial(
  v.object({
    description: v.array(v.string()),
    text: v.array(v.string()),
    title: v.array(v.string()),
  }),
)

export type ContentProSnippetsSchema = v.InferOutput<typeof ContentProSnippetsSchema>

export const InputCompanySchema = v.partial(
  v.object({
    companyName: v.string(),
    country: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type InputCompanySchema = v.InferOutput<typeof InputCompanySchema>

export const SimilarCompanySchema = v.partial(
  v.object({
    companyName: v.string(),
    description: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    title: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type SimilarCompanySchema = v.InferOutput<typeof SimilarCompanySchema>

export const SnippetSchema = v.partial(
  v.object({
    description: v.array(v.string()),
    text: v.array(v.string()),
    title: v.array(v.string()),
  }),
)

export type SnippetSchema = v.InferOutput<typeof SnippetSchema>

export const SimilarCompanySearchSchema = v.partial(
  v.object({
    companyName: v.string(),
    description: v.string(),
    employee: v.string(),
    industry: v.string(),
    linkedin: v.string(),
    snippets: v.array(SnippetSchema),
    title: v.string(),
    twitter: v.string(),
    website: v.string(),
  }),
)

export type SimilarCompanySearchSchema = v.InferOutput<typeof SimilarCompanySearchSchema>
