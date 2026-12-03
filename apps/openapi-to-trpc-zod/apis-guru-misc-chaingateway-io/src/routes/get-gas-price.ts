import { initTRPC, TRPCError } from '@trpc/server'
import { GetGasPriceSchema } from '../components'

const t = initTRPC.create()

export const getGasPriceRouter = t.router({
  postGetGasPrice: t.procedure.output(GetGasPriceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
