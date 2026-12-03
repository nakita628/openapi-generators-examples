import { os } from '@orpc/server'
import * as z from 'zod'
import { UserinfoSchema } from '../components'

export const getUserinfoV2Me = os
  .route({
    method: 'GET',
    path: '/userinfo/v2/me',
    tags: ['userinfo'],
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
  .output(UserinfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
