import { os } from '@orpc/server'
import * as z from 'zod'
import { KeywordSchema } from '../components'

export const getKeywordKeywordId = os
  .route({
    method: 'GET',
    path: '/keyword/{keywordId}',
    tags: ['other'],
    summary: 'Get keyword',
    description: 'Returns a single keyword in JSON format.\n',
    successDescription: 'Keyword returned',
  })
  .input(
    z.object({
      keywordId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  )
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
