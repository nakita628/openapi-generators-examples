import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteEventSubscription'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteEventSubscription'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
