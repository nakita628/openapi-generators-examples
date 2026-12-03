import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const getMeRouter = t.router({
  postGetMe: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
