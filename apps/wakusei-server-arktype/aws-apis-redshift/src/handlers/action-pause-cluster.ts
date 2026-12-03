import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionPauseCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PauseCluster',
    description: 'Pauses a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'PauseCluster'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPauseCluster = os
  .route({
    method: 'POST',
    path: '/#Action=PauseCluster',
    description: 'Pauses a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'PauseCluster'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
