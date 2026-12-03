import { os } from '@orpc/server'
import { DriverStatusSchema } from '../components'

export const putDriverAtRestaurant = os
  .route({
    method: 'PUT',
    path: '/driver-at-restaurant',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
    summary: 'Driver at restaurant',
    description: 'Driver at restaurant',
  })
  .input(DriverStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
