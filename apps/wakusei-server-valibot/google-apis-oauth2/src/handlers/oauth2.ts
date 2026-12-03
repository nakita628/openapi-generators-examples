import { os } from '@orpc/server'
import * as v from 'valibot'
import { TokeninfoSchema, UserinfoSchema } from '../components'

export const postOauth2V2Tokeninfo = os
  .route({
    method: 'POST',
    path: '/oauth2/v2/tokeninfo',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      access_token: v.optional(v.string()),
      id_token: v.optional(v.string()),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(UserinfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
