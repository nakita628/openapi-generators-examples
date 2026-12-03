import { os } from '@orpc/server'
import * as z from 'zod'
import { AboutSchema } from '../components'

export const getAbout = os
  .route({
    method: 'GET',
    path: '/about',
    tags: ['about'],
    description: "Gets information about the user, the user's Drive, and system capabilities.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(AboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
