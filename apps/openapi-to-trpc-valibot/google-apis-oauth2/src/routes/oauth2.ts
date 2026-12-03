import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TokeninfoSchema, UserinfoSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2V2Tokeninfo: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          access_token: v.string(),
          id_token: v.string(),
        }),
      ),
    )
    .output(TokeninfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2V2Userinfo: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(UserinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
