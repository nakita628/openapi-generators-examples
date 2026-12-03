import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      keywordId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
