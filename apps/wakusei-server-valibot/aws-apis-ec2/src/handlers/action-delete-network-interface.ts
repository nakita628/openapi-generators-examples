import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInterface',
    description:
      'Deletes the specified network interface. You must detach the network interface before you can delete it.',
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
      Action: v.literal('DeleteNetworkInterface'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInterface',
    description:
      'Deletes the specified network interface. You must detach the network interface before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteNetworkInterface'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
