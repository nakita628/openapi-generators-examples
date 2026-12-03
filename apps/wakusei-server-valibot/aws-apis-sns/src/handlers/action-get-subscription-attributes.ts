import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetSubscriptionAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetSubscriptionAttributes',
    description: 'Returns all of the properties of a subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionArn: v.string(),
      Action: v.literal('GetSubscriptionAttributes'),
      Version: v.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSubscriptionAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetSubscriptionAttributes',
    description: 'Returns all of the properties of a subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GetSubscriptionAttributes'), Version: v.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
