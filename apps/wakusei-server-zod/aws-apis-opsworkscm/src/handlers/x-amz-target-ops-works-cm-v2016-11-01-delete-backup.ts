import { os } from '@orpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DeleteBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
    description:
      '<p> Deletes a backup. You can delete both manual and automated backups. This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a backup deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(DeleteBackupRequestSchema)
  .output(DeleteBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
