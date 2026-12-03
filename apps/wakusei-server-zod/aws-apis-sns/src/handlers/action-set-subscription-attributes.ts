import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetSubscriptionAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=SetSubscriptionAttributes',
    description:
      'Allows a subscription owner to set an attribute of the subscription to a new value.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionArn: z.string(),
      AttributeName: z.string(),
      AttributeValue: z.string().exactOptional(),
      Action: z.literal('SetSubscriptionAttributes'),
      Version: z.literal('2010-03-31'),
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
    z.object({ Action: z.literal('SetSubscriptionAttributes'), Version: z.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
