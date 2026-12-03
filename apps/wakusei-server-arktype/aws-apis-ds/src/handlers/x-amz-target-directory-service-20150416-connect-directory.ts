import { os } from '@orpc/server'
import { ConnectDirectoryRequestSchema, ConnectDirectoryResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ConnectDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
    description:
      '<p>Creates an AD Connector to connect to a self-managed directory.</p> <p>Before you call <code>ConnectDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>ConnectDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    successDescription: 'Success',
  })
  .input(ConnectDirectoryRequestSchema)
  .output(ConnectDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
