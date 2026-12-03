import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteClusterSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterSubnetGroup',
    description: 'Deletes the specified cluster subnet group.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterSubnetGroupName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteClusterSubnetGroup'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClusterSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClusterSubnetGroup',
    description: 'Deletes the specified cluster subnet group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteClusterSubnetGroup'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
