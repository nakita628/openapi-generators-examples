import { os } from '@orpc/server'
import { type } from 'arktype'
import { InstanceArnSchema, ListPermissionSetsResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceListPermissionSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
    description: 'Lists the <a>PermissionSet</a>s in an IAM Identity Center instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceArn: type(InstanceArnSchema).and(
        type('unknown').describe(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    }),
  )
  .output(ListPermissionSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
