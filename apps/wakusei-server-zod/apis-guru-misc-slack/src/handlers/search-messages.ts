import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getSearchMessages = os
  .route({
    method: 'GET',
    path: '/search.messages',
    tags: ['search'],
    description: 'Searches for messages matching a query.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      highlight: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      query: z.string(),
      sort: z.string().exactOptional(),
      sort_dir: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
