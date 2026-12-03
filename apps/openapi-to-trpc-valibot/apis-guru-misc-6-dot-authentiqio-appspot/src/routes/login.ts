import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(v.object({ callback: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('sent')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
