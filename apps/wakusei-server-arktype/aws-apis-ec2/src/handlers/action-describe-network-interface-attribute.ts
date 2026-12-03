import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfaceAttribute',
    description:
      'Describes a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Attribute?': type("'description' | 'groupSet' | 'sourceDestCheck' | 'attachment'"),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkInterfaceId: type('string'),
      Action: type("'DescribeNetworkInterfaceAttribute'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'DescribeNetworkInterfaceAttribute'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
