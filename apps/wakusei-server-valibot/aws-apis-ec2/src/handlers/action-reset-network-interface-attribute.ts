import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResetNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetNetworkInterfaceAttribute',
    description:
      'Resets a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NetworkInterfaceId: v.string(),
      SourceDestCheck: v.optional(v.string()),
      Action: v.literal('ResetNetworkInterfaceAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetNetworkInterfaceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetNetworkInterfaceAttribute',
    description:
      'Resets a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ResetNetworkInterfaceAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
