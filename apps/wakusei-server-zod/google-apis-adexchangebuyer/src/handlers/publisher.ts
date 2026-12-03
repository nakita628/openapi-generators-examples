import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(GetPublisherProfilesByAccountIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
