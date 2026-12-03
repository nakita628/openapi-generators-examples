import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ActionType: v.picklist(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      OwnerAccount: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([NodeConfigurationOptionsFilterSchema, v.any()])),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('DescribeNodeConfigurationOptions'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeNodeConfigurationOptions'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
