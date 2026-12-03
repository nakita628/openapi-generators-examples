import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

export const getSigningPlatformsPlatformId = os
  .route({
    method: 'GET',
    path: '/signing-platforms/{platformId}',
    description: 'Returns information on a specific signing platform.',
    successDescription: 'Success',
  })
  .input(type({ platformId: type('string') }))
  .output(GetSigningPlatformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigningPlatforms = os
  .route({
    method: 'GET',
    path: '/signing-platforms',
    description:
      'Lists all signing platforms available in code signing that match the request parameters. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      'category?': type('string'),
      'partner?': type('string'),
      'target?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListSigningPlatformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
