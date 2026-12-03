import { os } from '@orpc/server'
import { OrderReadyToProcessEventSchema } from '../components'

export const postOrderReadyToProcess = os
  .route({
    method: 'POST',
    path: '/order_ready_to_process',
    summary: "Triggered when an order reaches it's order date.",
    description: "Triggered when an order reaches it's order date.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(OrderReadyToProcessEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
