import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const streamRouter = t.router({
  getStreamN: t.procedure.input(v.object({ n: v.pipe(v.number(), v.integer()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
