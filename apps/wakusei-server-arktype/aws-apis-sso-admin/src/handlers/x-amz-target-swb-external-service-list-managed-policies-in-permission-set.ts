import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InstanceArnSchema,
  ListManagedPoliciesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    description: 'Lists the AWS managed policy that is attached to a specified permission set.',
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
      PermissionSetArn: type(PermissionSetArnSchema).and(
        type('unknown').describe(
          'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
        ),
      ),
    }),
  )
  .output(ListManagedPoliciesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
