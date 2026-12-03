import { os } from '@orpc/server'
import * as z from 'zod'
import { CodeSearchResultsSchema } from '../components'

export const getSearchCode = os
  .route({
    method: 'GET',
    path: '/search/code',
    tags: ['repository'],
    summary: 'Search the code of all repositories',
    description:
      'Authentication is required. The default branches are searched with the code indexer. Regular expressions are not supported. The result window is limited to 1000 files (page * limit).',
    successDescription: 'CodeSearchResults',
  })
  .input(
    z.object({
      q: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CodeSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
