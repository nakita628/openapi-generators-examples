import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetSuggestedFollowsAll = os
  .route({
    method: 'GET',
    path: '/get_suggested_follows_all',
    summary: 'gets suggested follows during signup',
    successDescription: 'a list of users to follow. bios truncated to 80 chars.',
  })
  .input(
    type({
      'in_onboarding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
