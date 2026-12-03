import { os } from '@orpc/server'
import { CreateBackupRequestSchema, CreateBackupResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101CreateBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
    description:
      '<p> Creates an application-level backup of a server. While the server is in the <code>BACKING_UP</code> state, the server cannot be changed, and no additional backup can be created. </p> <p> Backups can be created for servers in <code>RUNNING</code>, <code>HEALTHY</code>, and <code>UNHEALTHY</code> states. By default, you can create a maximum of 50 manual backups. </p> <p> This operation is asynchronous. </p> <p> A <code>LimitExceededException</code> is thrown when the maximum number of manual backups is reached. An <code>InvalidStateException</code> is thrown when the server is not in any of the following states: RUNNING, HEALTHY, or UNHEALTHY. A <code>ResourceNotFoundException</code> is thrown when the server is not found. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(CreateBackupRequestSchema)
  .output(CreateBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
