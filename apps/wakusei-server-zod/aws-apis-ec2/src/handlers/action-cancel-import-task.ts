import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelImportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelImportTask',
    description: 'Cancels an in-process import virtual machine or import snapshot task.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CancelReason: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      ImportTaskId: z.string().exactOptional(),
      Action: z.literal('CancelImportTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelImportTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelImportTask',
    description: 'Cancels an in-process import virtual machine or import snapshot task.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CancelImportTask'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
