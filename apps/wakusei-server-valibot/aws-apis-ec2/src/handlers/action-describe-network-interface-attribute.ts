import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInterfaceAttribute',
    description:
      'Describes a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Attribute: v.optional(
        v.picklist(['description', 'groupSet', 'sourceDestCheck', 'attachment']),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NetworkInterfaceId: v.string(),
      Action: v.literal('DescribeNetworkInterfaceAttribute'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DescribeNetworkInterfaceAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
