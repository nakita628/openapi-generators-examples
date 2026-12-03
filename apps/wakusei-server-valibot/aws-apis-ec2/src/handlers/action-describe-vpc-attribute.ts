import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcAttribute',
    description:
      'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Attribute: v.picklist([
        'enableDnsSupport',
        'enableDnsHostnames',
        'enableNetworkAddressUsageMetrics',
      ]),
      VpcId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeVpcAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DescribeVpcAttribute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
