import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeVpcAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcAttribute',
    description:
      'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    type({
      Attribute: type(
        "'enableDnsSupport' | 'enableDnsHostnames' | 'enableNetworkAddressUsageMetrics'",
      ),
      VpcId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeVpcAttribute'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DescribeVpcAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
