import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categorizedObjectNamesRouter = t.router({
  getCategorizedObjectNames: t.procedure
    .input(v.partial(v.object({ object_type: v.union([v.string(), v.null()]) })))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
