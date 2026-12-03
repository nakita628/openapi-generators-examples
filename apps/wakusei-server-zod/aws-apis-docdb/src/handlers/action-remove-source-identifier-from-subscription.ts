import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemoveSourceIdentifierFromSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveSourceIdentifierFromSubscription',
    description:
      'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string(),
      SourceIdentifier: z.string(),
      Action: z.literal('RemoveSourceIdentifierFromSubscription'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('RemoveSourceIdentifierFromSubscription'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
