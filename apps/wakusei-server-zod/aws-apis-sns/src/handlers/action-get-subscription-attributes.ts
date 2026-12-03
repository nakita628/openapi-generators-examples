import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetSubscriptionAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetSubscriptionAttributes',
    description: 'Returns all of the properties of a subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionArn: z.string(),
      Action: z.literal('GetSubscriptionAttributes'),
      Version: z.literal('2010-03-31'),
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
    z.object({ Action: z.literal('GetSubscriptionAttributes'), Version: z.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
