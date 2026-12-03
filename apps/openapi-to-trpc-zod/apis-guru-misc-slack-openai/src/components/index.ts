import * as z from 'zod'

export const ResultSchema = z.object({
  message: z.string().exactOptional(),
  permalink: z.string().exactOptional(),
})

export type ResultSchema = z.infer<typeof ResultSchema>

export const SearchRequestSchema = z.object({
  query: z.string().meta({ description: 'Search query' }),
})

export type SearchRequestSchema = z.infer<typeof SearchRequestSchema>
