import { os } from '@orpc/server'
import { OrderReadyToShipEventSchema } from '../components'

export const postOrderReadyToShip = os
  .route({
    method: 'POST',
    path: '/order_ready_to_ship',
    summary: "Triggered when an order reaches it's shipping date.",
    description: "Triggered when an order reaches it's shipping date.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(OrderReadyToShipEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
