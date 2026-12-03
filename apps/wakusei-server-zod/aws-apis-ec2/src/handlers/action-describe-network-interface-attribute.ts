import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfaceAttribute',
    description:
      'Describes a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z
        .enum(['description', 'groupSet', 'sourceDestCheck', 'attachment'])
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NetworkInterfaceId: z.string(),
      Action: z.literal('DescribeNetworkInterfaceAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInterfaceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInterfaceAttribute',
    description:
      'Describes a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeNetworkInterfaceAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
