import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionDetailsSchema } from '../components'

export const getCheckSubscriptionId = os
  .route({
    method: 'GET',
    path: '/check-subscription/{id}',
    tags: ['support'],
    description: 'Returns the details of subscription data for a user with specified id.',
    successDescription: 'The data requested',
  })
  .input(type({ id: type('string') }))
  .output(SubscriptionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
