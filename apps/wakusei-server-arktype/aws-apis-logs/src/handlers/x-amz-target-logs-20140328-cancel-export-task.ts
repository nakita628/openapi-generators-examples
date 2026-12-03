import { os } from '@orpc/server'
import { CancelExportTaskRequestSchema } from '../components'

export const postXAmzTargetLogs20140328CancelExportTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.CancelExportTask',
    description:
      '<p>Cancels the specified export task.</p> <p>The task must be in the <code>PENDING</code> or <code>RUNNING</code> state.</p>',
    successDescription: 'Success',
  })
  .input(CancelExportTaskRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
