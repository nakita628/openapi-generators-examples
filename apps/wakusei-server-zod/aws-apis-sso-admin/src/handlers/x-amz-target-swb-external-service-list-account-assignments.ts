import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListAccountAssignmentsResponseSchema,
  PermissionSetArnSchema,
  TargetIdSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListAccountAssignments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    description:
      'Lists the assignee of the specified AWS account with the specified permission set.',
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
      AccountId: z.intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the AWS account from which to list the assignments.',
          }),
      ),
      PermissionSetArn: z.intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the permission set from which to list assignments.' }),
      ),
    }),
  )
  .output(ListAccountAssignmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
