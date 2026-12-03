import { os } from '@orpc/server'
import {
  CreateReplicationInstanceMessageSchema,
  CreateReplicationInstanceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101CreateReplicationInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
    description:
      '<p>Creates the replication instance using the specified parameters.</p> <p>DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.APIRole">Creating the IAM Roles to Use With the CLI and DMS API</a>. For information on the required permissions, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.IAMPermissions">IAM Permissions Needed to Use DMS</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateReplicationInstanceMessageSchema)
  .output(CreateReplicationInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
