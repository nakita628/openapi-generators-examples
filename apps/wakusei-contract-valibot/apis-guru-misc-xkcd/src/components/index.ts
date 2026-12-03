import * as v from 'valibot'

export const ComicSchema = v.partial(
  v.object({
    alt: v.string(),
    day: v.string(),
    img: v.string(),
    link: v.string(),
    month: v.string(),
    news: v.string(),
    num: v.number(),
    safe_title: v.string(),
    title: v.string(),
    transcript: v.string(),
    year: v.string(),
  }),
)

export type ComicSchema = v.InferOutput<typeof ComicSchema>
