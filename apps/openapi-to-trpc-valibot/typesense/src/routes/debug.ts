import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const debugRouter = t.router({
  getDebug: t.procedure.output(v.partial(v.object({ version: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
