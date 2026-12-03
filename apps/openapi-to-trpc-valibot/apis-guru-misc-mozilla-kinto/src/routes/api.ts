import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(v.record(v.string(), v.any())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
