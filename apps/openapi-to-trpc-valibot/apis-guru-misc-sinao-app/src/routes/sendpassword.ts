import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sendpasswordRouter = t.router({
  postSendpassword: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
