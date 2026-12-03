import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

export const getSigningPlatformsPlatformId = os
  .route({
    method: 'GET',
    path: '/signing-platforms/{platformId}',
    description: 'Returns information on a specific signing platform.',
    successDescription: 'Success',
  })
  .input(z.object({ platformId: z.string() }))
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
    z.object({
      category: z.string().exactOptional(),
      partner: z.string().exactOptional(),
      target: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSigningPlatformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
