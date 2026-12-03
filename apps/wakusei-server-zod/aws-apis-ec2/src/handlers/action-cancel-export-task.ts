import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelExportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelExportTask',
    description:
      'Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExportTaskId: z.string(),
      Action: z.literal('CancelExportTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelExportTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelExportTask',
    description:
      'Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CancelExportTask'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
