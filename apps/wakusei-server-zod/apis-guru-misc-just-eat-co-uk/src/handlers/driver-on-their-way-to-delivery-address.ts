import { os } from '@orpc/server'
import { DriverStatusSchema } from '../components'

export const putDriverOnTheirWayToDeliveryAddress = os
  .route({
    method: 'PUT',
    path: '/driver-on-their-way-to-delivery-address',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver on their way to delivery address',
    description: 'Driver on their way to delivery address',
  })
  .input(DriverStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
