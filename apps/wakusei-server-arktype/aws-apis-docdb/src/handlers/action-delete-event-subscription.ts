import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionName: type('string'),
      Action: type("'DeleteEventSubscription'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteEventSubscription'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
