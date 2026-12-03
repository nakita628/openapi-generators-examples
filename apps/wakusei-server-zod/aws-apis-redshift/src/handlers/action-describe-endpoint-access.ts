import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEndpointAccess',
    description: 'Describes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      ResourceOwner: z.string().max(2147483647).exactOptional(),
      EndpointName: z.string().max(2147483647).exactOptional(),
      VpcId: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeEndpointAccess'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeEndpointAccess'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
