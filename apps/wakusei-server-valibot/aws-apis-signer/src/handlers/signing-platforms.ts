import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

export const getSigningPlatformsPlatformId = os
  .route({
    method: 'GET',
    path: '/signing-platforms/{platformId}',
    description: 'Returns information on a specific signing platform.',
    successDescription: 'Success',
  })
  .input(v.object({ platformId: v.string() }))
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
    v.object({
      category: v.optional(v.string()),
      partner: v.optional(v.string()),
      target: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListSigningPlatformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
