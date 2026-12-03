import { os } from '@orpc/server'
import * as z from 'zod'
import { NodeConfigurationOptionsFilterSchema } from '../components'

export const getActionDescribeNodeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNodeConfigurationOptions',
    description:
      'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ActionType: z.enum(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotArn: z.string().max(2147483647).exactOptional(),
      OwnerAccount: z.string().max(2147483647).exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NodeConfigurationOptionsFilterSchema, z.any())),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribeNodeConfigurationOptions'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNodeConfigurationOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNodeConfigurationOptions',
    description:
      'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeNodeConfigurationOptions'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
