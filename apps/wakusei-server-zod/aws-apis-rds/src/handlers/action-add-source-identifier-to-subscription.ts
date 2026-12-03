import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddSourceIdentifierToSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=AddSourceIdentifierToSubscription',
    description: 'Adds a source identifier to an existing RDS event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string(),
      SourceIdentifier: z.string(),
      Action: z.literal('AddSourceIdentifierToSubscription'),
      Version: z.literal('2014-10-31'),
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
    z.object({
      Action: z.literal('AddSourceIdentifierToSubscription'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
