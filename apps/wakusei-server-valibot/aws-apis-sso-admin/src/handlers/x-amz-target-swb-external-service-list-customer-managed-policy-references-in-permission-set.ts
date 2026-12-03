import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InstanceArnSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    description:
      'Lists all customer managed policies attached to a specified <a>PermissionSet</a>.',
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
            'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
          ),
        ),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>. ')),
      ]),
    }),
  )
  .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
