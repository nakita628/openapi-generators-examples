import { os } from '@orpc/server'
import * as z from 'zod'
import { TokeninfoSchema, UserinfoSchema } from '../components'

export const postOauth2V2Tokeninfo = os
  .route({
    method: 'POST',
    path: '/oauth2/v2/tokeninfo',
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
      access_token: z.string().exactOptional(),
      id_token: z.string().exactOptional(),
    }),
  )
  .output(TokeninfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2V2Userinfo = os
  .route({
    method: 'GET',
    path: '/oauth2/v2/userinfo',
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
