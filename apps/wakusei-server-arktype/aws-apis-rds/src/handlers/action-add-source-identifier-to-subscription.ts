import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAddSourceIdentifierToSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=AddSourceIdentifierToSubscription',
    description: 'Adds a source identifier to an existing RDS event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionName: type('string'),
      SourceIdentifier: type('string'),
      Action: type("'AddSourceIdentifierToSubscription'"),
      Version: type("'2014-10-31'"),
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
    type({ Action: type("'AddSourceIdentifierToSubscription'"), Version: type("'2014-10-31'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
