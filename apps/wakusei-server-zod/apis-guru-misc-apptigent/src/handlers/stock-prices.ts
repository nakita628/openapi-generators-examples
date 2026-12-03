import { os } from '@orpc/server'
import { InputStockPricesSchema, OutputStockPriceSchema } from '../components'

export const postStockPrices = os
  .route({
    method: 'POST',
    path: '/StockPrices',
    tags: ['Finance'],
    summary: 'Finance - Stock prices',
    description: 'Get current and historical stock price information',
  })
  .input(InputStockPricesSchema)
  .output(OutputStockPriceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
