import { os } from '@orpc/server'
import {
  DescribeStackProvisioningParametersRequestSchema,
  DescribeStackProvisioningParametersResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeStackProvisioningParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
    description:
      '<p>Requests a description of a stack\'s provisioning parameters.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeStackProvisioningParametersRequestSchema)
  .output(DescribeStackProvisioningParametersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
