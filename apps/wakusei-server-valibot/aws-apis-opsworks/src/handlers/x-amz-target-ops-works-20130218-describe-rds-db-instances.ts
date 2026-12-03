import { os } from '@orpc/server'
import {
  DescribeRdsDbInstancesRequestSchema,
  DescribeRdsDbInstancesResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeRdsDbInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances',
    description:
      '<p>Describes Amazon RDS instances.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
    successDescription: 'Success',
  })
  .input(DescribeRdsDbInstancesRequestSchema)
  .output(DescribeRdsDbInstancesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
