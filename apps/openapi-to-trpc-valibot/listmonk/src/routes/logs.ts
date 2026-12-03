import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure.output(v.partial(v.object({ data: v.array(v.string()) }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
