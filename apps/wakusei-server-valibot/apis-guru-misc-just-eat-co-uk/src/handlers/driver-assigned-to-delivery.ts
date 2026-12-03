import { os } from '@orpc/server'
import { DriverStatusSchema } from '../components'

export const putDriverAssignedToDelivery = os
  .route({
    method: 'PUT',
    path: '/driver-assigned-to-delivery',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver Assigned to Delivery',
    description: 'Driver Assigned to Delivery',
  })
  .input(DriverStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
