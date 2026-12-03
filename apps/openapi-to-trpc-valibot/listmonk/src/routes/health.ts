import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(v.partial(v.object({ data: v.boolean() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
