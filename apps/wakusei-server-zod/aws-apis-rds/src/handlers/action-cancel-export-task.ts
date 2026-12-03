import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelExportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelExportTask',
    description:
      "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExportTaskIdentifier: z.string(),
      Action: z.literal('CancelExportTask'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelExportTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelExportTask',
    description:
      "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CancelExportTask'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
