import { os } from '@orpc/server'
import * as z from 'zod'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

export const getSearchHints = os
  .route({
    method: 'GET',
    path: '/Search/Hints',
    tags: ['Search'],
    summary: 'Gets the search hint result.',
    successDescription: 'Search hint returned.',
  })
  .input(
    z.object({
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      searchTerm: z.string(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      includePeople: z.stringbool().default(true).exactOptional(),
      includeMedia: z.stringbool().default(true).exactOptional(),
      includeGenres: z.stringbool().default(true).exactOptional(),
      includeStudios: z.stringbool().default(true).exactOptional(),
      includeArtists: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(SearchHintResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
