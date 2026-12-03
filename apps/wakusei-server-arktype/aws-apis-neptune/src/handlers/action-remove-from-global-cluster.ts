import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRemoveFromGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      DbClusterIdentifier: type('string'),
      Action: type("'RemoveFromGlobalCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveFromGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveFromGlobalCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
