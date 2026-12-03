import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ClusterSubnetGroupName: z.string().max(2147483647),
      Description: z.string().max(2147483647).exactOptional(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Action: z.literal('ModifyClusterSubnetGroup'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('ModifyClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
