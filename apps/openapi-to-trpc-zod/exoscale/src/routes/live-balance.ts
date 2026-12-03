import { initTRPC, TRPCError } from '@trpc/server'
import { LiveBalanceSchema } from '../components'

const t = initTRPC.create()

export const liveBalanceRouter = t.router({
  getLiveBalance: t.procedure.output(LiveBalanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
