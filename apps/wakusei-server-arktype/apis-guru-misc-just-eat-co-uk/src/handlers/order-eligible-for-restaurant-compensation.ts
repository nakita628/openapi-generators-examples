import { os } from '@orpc/server'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

export const postOrderEligibleForRestaurantCompensation = os
  .route({
    method: 'POST',
    path: '/order-eligible-for-restaurant-compensation',
    tags: ['RestaurantQueries Webhooks', 'publicly-accessible'],
    summary: 'Order Eligible For Restaurant Compensation',
    description:
      'This webhook will be invoked for every cancelled order and it will inform if the order is eligible for compensation.\n',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(OrderEligibleForRestaurantCompensationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
