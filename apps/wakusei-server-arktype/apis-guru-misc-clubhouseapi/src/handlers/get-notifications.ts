import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetNotifications = os
  .route({
    method: 'GET',
    path: '/get_notifications',
    summary: 'get notifications (the bell icon)',
    successDescription: 'Returns a list of notifications.',
  })
  .input(
    type({
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
