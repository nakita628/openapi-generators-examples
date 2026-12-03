import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEventSubscription',
    description: 'Deletes an Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteEventSubscription'),
      Version: v.literal('2012-12-01'),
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
  .input(
    v.object({ Action: v.literal('DeleteEventSubscription'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
