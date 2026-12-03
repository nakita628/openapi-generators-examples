import { os } from '@orpc/server'
import { DeleteBackupInputSchema, DeleteBackupOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DeleteBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
    description:
      '<p>Deletes an existing backup of a table.</p> <p>You can call <code>DeleteBackup</code> at a maximum rate of 10 times per second.</p>',
    successDescription: 'Success',
  })
  .input(DeleteBackupInputSchema)
  .output(DeleteBackupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
