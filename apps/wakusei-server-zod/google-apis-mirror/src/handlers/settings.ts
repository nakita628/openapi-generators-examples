import { os } from '@orpc/server'
import * as z from 'zod'

export const getSettingsId = os
  .route({
    method: 'GET',
    path: '/settings/{id}',
    tags: ['settings'],
    description: 'Gets a single setting by ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
