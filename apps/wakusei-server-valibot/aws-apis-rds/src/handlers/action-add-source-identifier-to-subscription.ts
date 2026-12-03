import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddSourceIdentifierToSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=AddSourceIdentifierToSubscription',
    description: 'Adds a source identifier to an existing RDS event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionName: v.string(),
      SourceIdentifier: v.string(),
      Action: v.literal('AddSourceIdentifierToSubscription'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddSourceIdentifierToSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=AddSourceIdentifierToSubscription',
    description: 'Adds a source identifier to an existing RDS event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AddSourceIdentifierToSubscription'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
