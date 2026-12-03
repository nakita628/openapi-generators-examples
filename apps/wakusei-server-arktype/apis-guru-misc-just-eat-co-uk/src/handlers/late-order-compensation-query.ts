import { os } from '@orpc/server'
import { LateOrderCompensationQuery2Schema } from '../components'

export const postLateOrderCompensationQuery = os
  .route({
    method: 'POST',
    path: '/late-order-compensation-query',
    tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
    summary: 'late order compensation query, restaurant response required',
    description:
      'This webhook will be invoked when a late order compensation query has been raised and a restaurant response is required.',
    successDescription:
      'Respond with a 200 status code to indicate that you have received the notification',
  })
  .input(LateOrderCompensationQuery2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
