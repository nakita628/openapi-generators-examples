import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAbsoluteRedirectN = os
  .route({
    method: 'GET',
    path: '/absolute-redirect/{n}',
    tags: ['Redirects'],
    summary: 'Absolutely 302 Redirects n times.',
  })
  .input(
    type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
