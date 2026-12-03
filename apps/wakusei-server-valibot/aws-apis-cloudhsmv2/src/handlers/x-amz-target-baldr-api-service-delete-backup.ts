import { os } from '@orpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceDeleteBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.DeleteBackup',
    description:
      'Deletes a specified AWS CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see <a>RestoreBackup</a>.',
    successDescription: 'Success',
  })
  .input(DeleteBackupRequestSchema)
  .output(DeleteBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
