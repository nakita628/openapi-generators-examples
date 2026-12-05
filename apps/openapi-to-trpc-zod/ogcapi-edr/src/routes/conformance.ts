import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const conformanceRouter = t.router({
  getConformance: t.procedure.output(z.object({ conformsTo: z.array(z.string()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
