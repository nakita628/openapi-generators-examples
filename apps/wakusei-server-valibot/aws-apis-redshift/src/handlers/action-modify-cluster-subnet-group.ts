import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Description: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Action: v.literal('ModifyClusterSubnetGroup'),
      Version: v.literal('2012-12-01'),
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
  .input(
    v.object({ Action: v.literal('ModifyClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
