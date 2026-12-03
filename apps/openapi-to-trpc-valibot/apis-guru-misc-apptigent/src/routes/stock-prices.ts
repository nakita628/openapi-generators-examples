import { initTRPC, TRPCError } from '@trpc/server'
import { InputStockPricesSchema, OutputStockPriceSchema } from '../components'

const t = initTRPC.create()

export const StockPricesRouter = t.router({
  postStockPrices: t.procedure
    .input(InputStockPricesSchema)
    .output(OutputStockPriceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
