import { os } from '@orpc/server'
import { InputMarketIndexSchema, OutputMarketIndexSchema } from '../components'

export const postMarketIndex = os
  .route({
    method: 'POST',
    path: '/MarketIndex',
    tags: ['Finance'],
    summary: 'Finance - Market index',
    description: 'Get current and historical market index information',
  })
  .input(InputMarketIndexSchema)
  .output(OutputMarketIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
