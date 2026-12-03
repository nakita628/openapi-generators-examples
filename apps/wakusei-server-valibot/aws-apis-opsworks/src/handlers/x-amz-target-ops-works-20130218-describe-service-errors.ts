import { os } from '@orpc/server'
import {
  DescribeServiceErrorsRequestSchema,
  DescribeServiceErrorsResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeServiceErrors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors',
    description:
      '<p>Describes AWS OpsWorks Stacks service errors.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
    successDescription: 'Success',
  })
  .input(DescribeServiceErrorsRequestSchema)
  .output(DescribeServiceErrorsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
