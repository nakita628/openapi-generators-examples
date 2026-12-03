import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRemoveSourceIdentifierFromSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveSourceIdentifierFromSubscription',
    description:
      'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionName: type('string'),
      SourceIdentifier: type('string'),
      Action: type("'RemoveSourceIdentifierFromSubscription'"),
      Version: type("'2014-10-31'"),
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
    type({
      Action: type("'RemoveSourceIdentifierFromSubscription'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
