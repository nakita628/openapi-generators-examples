import { initTRPC, TRPCError } from '@trpc/server'
import { EarningsSchema } from '../components'

const t = initTRPC.create()

export const earningsRouter = t.router({
  getEarnings: t.procedure.output(EarningsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
