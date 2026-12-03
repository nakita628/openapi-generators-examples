import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDetachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Force: z.stringbool().exactOptional(),
      Action: z.literal('DetachNetworkInterface'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DetachNetworkInterface'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
