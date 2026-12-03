import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetSubscriptionAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetSubscriptionAttributes',
    description:
      'Allows a subscription owner to set an attribute of the subscription to a new value.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionArn: type('string'),
      AttributeName: type('string'),
      'AttributeValue?': type('string'),
      Action: type("'SetSubscriptionAttributes'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetSubscriptionAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=SetSubscriptionAttributes',
    description:
      'Allows a subscription owner to set an attribute of the subscription to a new value.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetSubscriptionAttributes'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
