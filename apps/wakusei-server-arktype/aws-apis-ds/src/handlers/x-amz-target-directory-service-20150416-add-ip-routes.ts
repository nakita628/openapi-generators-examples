import { os } from '@orpc/server'
import { AddIpRoutesRequestSchema, AddIpRoutesResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416AddIpRoutes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.AddIpRoutes',
    description:
      '<p>If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. <i>AddIpRoutes</i> adds this address block. You can also use <i>AddIpRoutes</i> to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. </p> <p>Before you call <i>AddIpRoutes</i>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <i>AddIpRoutes</i> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
    successDescription: 'Success',
  })
  .input(AddIpRoutesRequestSchema)
  .output(AddIpRoutesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
