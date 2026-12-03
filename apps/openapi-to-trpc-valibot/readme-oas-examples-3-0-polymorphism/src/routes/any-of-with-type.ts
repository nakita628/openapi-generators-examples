import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const anyOfWithTypeRouter = t.router({
  postAnyOfWithType: t.procedure
    .input(v.partial(v.object({ event: v.union([v.string(), v.string()]) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
