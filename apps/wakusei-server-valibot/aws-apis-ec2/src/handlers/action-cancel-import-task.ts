import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelImportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelImportTask',
    description: 'Cancels an in-process import virtual machine or import snapshot task.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CancelReason: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ImportTaskId: v.optional(v.string()),
      Action: v.literal('CancelImportTask'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('CancelImportTask'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
