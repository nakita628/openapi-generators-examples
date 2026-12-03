import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceArn: v.intersect([
        InstanceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
          ),
        ),
      ]),
    }),
  )
  .output(ListManagedPoliciesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
