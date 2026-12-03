import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceArn: type(InstanceArnSchema).and(
        type('unknown').describe(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
      PermissionSetArn: type(PermissionSetArnSchema).and(
        type('unknown').describe('The ARN of the <code>PermissionSet</code>. '),
      ),
    }),
  )
  .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
