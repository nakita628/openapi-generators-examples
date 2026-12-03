import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

export const getPublisherAccountIdProfiles = os
  .route({
    method: 'GET',
    path: '/publisher/{accountId}/profiles',
    tags: ['pubprofiles'],
    description: 'Gets the requested publisher profile(s) by publisher accountId.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(GetPublisherProfilesByAccountIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
