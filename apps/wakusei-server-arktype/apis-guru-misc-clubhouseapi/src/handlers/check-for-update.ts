import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCheckForUpdate = os
  .route({
    method: 'GET',
    path: '/check_for_update',
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
    successDescription: 'successful response',
  })
  .input(
    type({
      'is_testflight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
