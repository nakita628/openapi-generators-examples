import { os } from '@orpc/server'
import { LateOrderQuerySchema } from '../components'

export const postLateOrderQuery = os
  .route({
    method: 'POST',
    path: '/late-order-query',
    tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
    summary: 'late order query, restaurant response required',
    description:
      'This webhook will be invoked when a late order query has been raised and a restaurant response is required.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification.',
  })
  .input(LateOrderQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
