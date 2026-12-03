import { os } from '@orpc/server'
import { DriverStatusSchema } from '../components'

export const putDriverAtDeliveryAddress = os
  .route({
    method: 'PUT',
    path: '/driver-at-delivery-address',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver at delivery address',
    description: 'Driver at delivery address',
  })
  .input(DriverStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
