import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubUserJSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const makeSubUserKeyRouter = t.router({
  postMakeSubUserKey: t.procedure
    .input(
      v.object({
        apiID: v.string(),
        apiKey: v.string(),
        siteName: v.optional(v.string(), 'localhost'),
        endPoints: v.optional(v.array(v.string()), ['*']),
      }),
    )
    .output(SubUserJSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
