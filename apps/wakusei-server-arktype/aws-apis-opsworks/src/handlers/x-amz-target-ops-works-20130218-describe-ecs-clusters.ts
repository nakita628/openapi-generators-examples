import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeEcsClustersResultSchema, StringSchema, StringsSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeEcsClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters',
    description:
      '<p>Describes Amazon ECS clusters that are registered with a stack. If you specify only a stack ID, you can use the <code>MaxResults</code> and <code>NextToken</code> parameters to paginate the response. However, AWS OpsWorks Stacks currently supports only one cluster per layer, so the result set has a maximum of one element.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permission. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'EcsClusterArns?': type(StringsSchema).and(
        type('unknown').describe('A list of ARNs, one for each cluster to be described.'),
      ),
      'StackId?': type(StringSchema).and(
        type('unknown').describe(
          'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
        ),
      ),
    }),
  )
  .output(DescribeEcsClustersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
