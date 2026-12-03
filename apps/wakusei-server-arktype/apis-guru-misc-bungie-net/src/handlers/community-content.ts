import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCommunityContentGetSortMediaFilterPage = os
  .route({
    method: 'GET',
    path: '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
    tags: ['CommunityContent'],
    description: 'Returns community content.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      mediaFilter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sort: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
