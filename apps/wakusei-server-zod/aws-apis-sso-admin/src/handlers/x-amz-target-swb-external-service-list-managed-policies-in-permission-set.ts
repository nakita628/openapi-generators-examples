import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceArn: z.intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      ),
      PermissionSetArn: z.intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
          }),
      ),
    }),
  )
  .output(ListManagedPoliciesInPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
