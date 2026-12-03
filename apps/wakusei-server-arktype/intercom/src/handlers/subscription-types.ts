import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionTypeListSchema, SubscriptionTypeSchema } from '../components'

export const getSubscriptionTypes = os
  .route({
    method: 'GET',
    path: '/subscription_types',
    tags: ['Subscription Types'],
    summary: 'List subscription types',
    description:
      'You can list all subscription types. A list of subscription type objects will be returned.\n\nRequires the `read_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .output(SubscriptionTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionTypesId = os
  .route({
    method: 'GET',
    path: '/subscription_types/{id}',
    tags: ['Subscription Types'],
    summary: 'Retrieve a subscription type',
    description:
      'You can fetch the details of a single subscription type by making a GET request to `https://api.intercom.io/subscription_types/<id>`.\n\nRequires the `read_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(type({ id: type('string') }))
  .output(SubscriptionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
