import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceArn: z.intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
          }),
      ),
      PermissionSetArn: z.intersection(
        PermissionSetArnSchema,
        z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>. ' }),
      ),
    }),
  )
  .output(ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
