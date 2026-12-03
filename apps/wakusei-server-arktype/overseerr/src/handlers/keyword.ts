import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      keywordId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(KeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
