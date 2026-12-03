import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcAttribute',
    description:
      'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum([
        'enableDnsSupport',
        'enableDnsHostnames',
        'enableNetworkAddressUsageMetrics',
      ]),
      VpcId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeVpcAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcAttribute',
    description:
      'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeVpcAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
