import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const multipleResponsesRouter = t.router({
  getMultipleResponsesObject: t.procedure
    .output(v.partial(v.object({ hello: v.string(), there: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
