import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCancelResize = os
  .route({
    method: 'GET',
    path: '/#Action=CancelResize',
    description: 'Cancels a resize operation for a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'CancelResize'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelResize = os
  .route({
    method: 'POST',
    path: '/#Action=CancelResize',
    description: 'Cancels a resize operation for a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CancelResize'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
