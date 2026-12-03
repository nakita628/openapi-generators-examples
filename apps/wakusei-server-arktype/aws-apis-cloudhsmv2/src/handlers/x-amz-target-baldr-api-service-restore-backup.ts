import { os } from '@orpc/server'
import { RestoreBackupRequestSchema, RestoreBackupResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceRestoreBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.RestoreBackup',
    description:
      'Restores a specified AWS CloudHSM backup that is in the <code>PENDING_DELETION</code> state. For mor information on deleting a backup, see <a>DeleteBackup</a>.',
    successDescription: 'Success',
  })
  .input(RestoreBackupRequestSchema)
  .output(RestoreBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
