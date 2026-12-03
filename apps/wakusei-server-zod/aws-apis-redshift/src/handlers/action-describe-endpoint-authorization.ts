import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeEndpointAuthorization = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEndpointAuthorization',
    description: 'Describes an endpoint authorization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      Account: z.string().max(2147483647).exactOptional(),
      Grantee: z.stringbool().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeEndpointAuthorization'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEndpointAuthorization = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEndpointAuthorization',
    description: 'Describes an endpoint authorization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeEndpointAuthorization'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
