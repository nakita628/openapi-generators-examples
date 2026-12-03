import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserinfoSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfoV2Me: t.procedure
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
