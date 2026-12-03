import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const subscribeRouter = t.router({
  postSubscribe: t.procedure
    .input(v.partial(v.object({ url: v.pipe(v.string(), v.url()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
