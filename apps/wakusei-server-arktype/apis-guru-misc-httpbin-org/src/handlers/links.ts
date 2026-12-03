import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLinksNOffset = os
  .route({
    method: 'GET',
    path: '/links/{n}/{offset}',
    tags: ['Dynamic data'],
    summary: 'Generate a page containing n links to other pages which do the same.',
    successDescription: 'HTML links.',
  })
  .input(
    type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
