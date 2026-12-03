import * as v from 'valibot'

export const ResultSchema = v.partial(v.object({ message: v.string(), permalink: v.string() }))

export type ResultSchema = v.InferOutput<typeof ResultSchema>

export const SearchRequestSchema = v.object({
  query: v.pipe(v.string(), v.description('Search query')),
})

export type SearchRequestSchema = v.InferOutput<typeof SearchRequestSchema>
