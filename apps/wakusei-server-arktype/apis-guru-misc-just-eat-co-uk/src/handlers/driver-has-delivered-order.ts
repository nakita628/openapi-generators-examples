import { os } from '@orpc/server'
import { DriverStatusSchema } from '../components'

export const putDriverHasDeliveredOrder = os
  .route({
    method: 'PUT',
    path: '/driver-has-delivered-order',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver has delivered order',
    description: 'Driver has delivered order',
  })
  .input(DriverStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
