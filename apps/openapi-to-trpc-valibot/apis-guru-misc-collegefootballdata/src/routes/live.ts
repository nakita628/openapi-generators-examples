import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LivePlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const liveRouter = t.router({
  getLivePlays: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LivePlayByPlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
