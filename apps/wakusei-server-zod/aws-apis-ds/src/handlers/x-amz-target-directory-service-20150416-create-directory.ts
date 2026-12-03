import { os } from '@orpc/server'
import { CreateDirectoryRequestSchema, CreateDirectoryResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416CreateDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateDirectory',
    description:
      '<p>Creates a Simple AD directory. For more information, see <a href="https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html">Simple Active Directory</a> in the <i>Directory Service Admin Guide</i>.</p> <p>Before you call <code>CreateDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>CreateDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDirectoryRequestSchema)
  .output(CreateDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
