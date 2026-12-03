import * as v from 'valibot'

export const NewsItemSchema = v.partial(
  v.object({ created: v.string(), ref: v.string(), thumbnail: v.string(), title: v.string() }),
)

export type NewsItemSchema = v.InferOutput<typeof NewsItemSchema>

export const ApiResponseSchema = v.object({
  getLatestNewsForChatGPT: v.pipe(
    v.array(NewsItemSchema),
    v.description('The list of latest news.'),
  ),
})

export type ApiResponseSchema = v.InferOutput<typeof ApiResponseSchema>
