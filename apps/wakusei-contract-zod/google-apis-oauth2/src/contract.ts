import { oc } from '@orpc/contract'
import * as z from 'zod'
import { TokeninfoSchema, UserinfoSchema } from './components'

export const contract = {
  postOauth2V2Tokeninfo: oc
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
    .output(TokeninfoSchema),
  getOauth2V2Userinfo: oc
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
    .output(UserinfoSchema),
  getUserinfoV2Me: oc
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
    .output(UserinfoSchema),
}
