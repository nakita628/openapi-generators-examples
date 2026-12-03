import { os } from '@orpc/server'
import {
  StartMailboxExportJobRequestSchema,
  StartMailboxExportJobResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceStartMailboxExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.StartMailboxExportJob',
    description:
      'Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/mail-export.html">Exporting mailbox content</a> in the <i>WorkMail Administrator Guide</i>.',
    successDescription: 'Success',
  })
  .input(StartMailboxExportJobRequestSchema)
  .output(StartMailboxExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
