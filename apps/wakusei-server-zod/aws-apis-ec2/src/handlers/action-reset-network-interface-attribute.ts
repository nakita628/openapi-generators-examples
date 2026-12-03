import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetNetworkInterfaceAttribute',
    description:
      'Resets a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkInterfaceId: z.string(),
      SourceDestCheck: z.string().exactOptional(),
      Action: z.literal('ResetNetworkInterfaceAttribute'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ResetNetworkInterfaceAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
