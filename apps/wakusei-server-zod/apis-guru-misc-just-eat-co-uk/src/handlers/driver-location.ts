import { os } from '@orpc/server'
import { DriverLocationSchema } from '../components'

export const putDriverLocation = os
  .route({
    method: 'PUT',
    path: '/driver-location',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver Location',
    description: 'Driver Location',
  })
  .input(DriverLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
