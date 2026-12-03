import { os } from '@orpc/server'
import {
  CancelMailboxExportJobRequestSchema,
  CancelMailboxExportJobResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceCancelMailboxExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CancelMailboxExportJob',
    description:
      '<p>Cancels a mailbox export job.</p> <note> <p>If the mailbox export job is near completion, it might not be possible to cancel it.</p> </note>',
    successDescription: 'Success',
  })
  .input(CancelMailboxExportJobRequestSchema)
  .output(CancelMailboxExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
