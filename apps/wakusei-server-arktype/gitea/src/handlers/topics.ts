import { os } from '@orpc/server'
import { type } from 'arktype'
import { TopicListResponseSchema } from '../components'

export const getTopicsSearch = os
  .route({
    method: 'GET',
    path: '/topics/search',
    tags: ['repository'],
    summary: 'search topics via keyword',
    successDescription: 'TopicListResponse',
  })
  .input(
    type({
      q: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TopicListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
