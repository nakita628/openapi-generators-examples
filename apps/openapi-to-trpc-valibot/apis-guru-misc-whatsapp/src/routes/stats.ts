import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsApp: t.procedure
    .input(v.partial(v.object({ format: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDb: t.procedure
    .input(v.partial(v.object({ format: v.string() })))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
