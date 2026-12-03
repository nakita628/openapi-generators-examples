import { os } from '@orpc/server'
import { DeleteDirectoryRequestSchema, DeleteDirectoryResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DeleteDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeleteDirectory',
    description:
      '<p>Deletes an Directory Service directory.</p> <p>Before you call <code>DeleteDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>DeleteDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDirectoryRequestSchema)
  .output(DeleteDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
