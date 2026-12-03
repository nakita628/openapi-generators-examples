import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInterfacePermissionIdSchema } from '../components'

export const getActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInterfacePermissionId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(NetworkInterfacePermissionIdSchema),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(255),
        )
        .exactOptional(),
      Action: z.literal('DescribeNetworkInterfacePermissions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInterfacePermissions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInterfacePermissions',
    description: 'Describes the permissions for your network interfaces. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInterfacePermissions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
