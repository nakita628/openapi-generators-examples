import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEndpointAccess',
    description: 'Describes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ResourceOwner: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      EndpointName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      VpcId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
      Action: v.literal('DescribeEndpointAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEndpointAccess',
    description: 'Describes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeEndpointAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
