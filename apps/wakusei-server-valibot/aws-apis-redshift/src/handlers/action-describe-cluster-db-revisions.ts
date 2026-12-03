import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeClusterDbRevisions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClusterDbRevisions',
    description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DescribeClusterDbRevisions'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClusterDbRevisions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClusterDbRevisions',
    description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeClusterDbRevisions'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
