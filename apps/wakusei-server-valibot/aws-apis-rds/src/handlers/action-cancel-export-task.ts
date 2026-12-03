import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelExportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelExportTask',
    description:
      "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ExportTaskIdentifier: v.string(),
      Action: v.literal('CancelExportTask'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CancelExportTask'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
