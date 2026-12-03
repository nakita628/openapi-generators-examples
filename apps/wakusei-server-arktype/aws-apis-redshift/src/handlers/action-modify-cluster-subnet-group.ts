import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyClusterSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSubnetGroup',
    description:
      'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterSubnetGroupName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Description?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      SubnetIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyClusterSubnetGroup'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterSubnetGroup',
    description:
      'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyClusterSubnetGroup'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
