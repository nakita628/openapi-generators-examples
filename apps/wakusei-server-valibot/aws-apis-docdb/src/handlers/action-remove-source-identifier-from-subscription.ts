import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveSourceIdentifierFromSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveSourceIdentifierFromSubscription',
    description:
      'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionName: v.string(),
      SourceIdentifier: v.string(),
      Action: v.literal('RemoveSourceIdentifierFromSubscription'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveSourceIdentifierFromSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveSourceIdentifierFromSubscription',
    description:
      'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('RemoveSourceIdentifierFromSubscription'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
