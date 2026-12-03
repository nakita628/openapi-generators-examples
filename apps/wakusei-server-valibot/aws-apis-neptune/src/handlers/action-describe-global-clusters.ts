import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeGlobalClusters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeGlobalClusters',
    description:
      'Returns information about Neptune global database clusters. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      ),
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
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeGlobalClusters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeGlobalClusters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeGlobalClusters',
    description:
      'Returns information about Neptune global database clusters. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeGlobalClusters'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
