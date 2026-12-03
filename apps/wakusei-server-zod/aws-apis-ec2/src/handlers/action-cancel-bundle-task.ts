import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelBundleTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      BundleId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CancelBundleTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelBundleTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CancelBundleTask'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
