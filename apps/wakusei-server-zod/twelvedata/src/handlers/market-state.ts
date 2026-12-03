import { os } from '@orpc/server'
import * as z from 'zod'
import { MarketStateResponseItemSchema } from '../components'

export const getMarketState = os
  .route({
    method: 'GET',
    path: '/market_state',
    tags: ['reference_data'],
    summary: 'Market state',
    description:
      'The market state endpoint provides real-time information on the operational status of all available stock exchanges. It returns data on whether each exchange is currently open or closed, along with the time remaining until the next opening or closing. This endpoint is useful for users who need to monitor exchange hours and plan their trading activities accordingly.',
  })
  .input(
    z.object({
      exchange: z.string().exactOptional(),
      code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(z.array(MarketStateResponseItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
