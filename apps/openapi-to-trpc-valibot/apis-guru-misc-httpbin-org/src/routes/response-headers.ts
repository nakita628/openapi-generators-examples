import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const responseHeadersRouter = t.router({
  getResponseHeaders: t.procedure.input(v.partial(v.object({ freeform: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postResponseHeaders: t.procedure
    .input(v.partial(v.object({ freeform: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
