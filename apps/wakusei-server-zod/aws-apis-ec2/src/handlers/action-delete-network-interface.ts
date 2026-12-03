import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInterface',
    description:
      'Deletes the specified network interface. You must detach the network interface before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkInterfaceId: z.string(),
      Action: z.literal('DeleteNetworkInterface'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DeleteNetworkInterface'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
