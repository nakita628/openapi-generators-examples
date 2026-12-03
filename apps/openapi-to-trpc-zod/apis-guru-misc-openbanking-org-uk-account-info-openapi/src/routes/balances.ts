import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadBalance1Schema } from '../components'

const t = initTRPC.create()

export const balancesRouter = t.router({
  getBalances: t.procedure.output(OBReadBalance1Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
