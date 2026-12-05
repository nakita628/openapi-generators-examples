import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const conformanceRouter = t.router({
  getConformance: t.procedure.output(v.object({ conformsTo: v.array(v.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
