import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetSubscriptionAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetSubscriptionAttributes',
    description:
      'Allows a subscription owner to set an attribute of the subscription to a new value.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionArn: v.string(),
      AttributeName: v.string(),
      AttributeValue: v.optional(v.string()),
      Action: v.literal('SetSubscriptionAttributes'),
      Version: v.literal('2010-03-31'),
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
  .input(
    v.object({ Action: v.literal('SetSubscriptionAttributes'), Version: v.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
