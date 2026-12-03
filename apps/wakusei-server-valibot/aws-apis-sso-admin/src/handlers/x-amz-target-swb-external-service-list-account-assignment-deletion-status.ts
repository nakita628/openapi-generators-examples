import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InstanceArnSchema,
  ListAccountAssignmentDeletionStatusResponseSchema,
  OperationStatusFilterSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    description:
      'Lists the status of the AWS account assignment deletion requests for a specified IAM Identity Center instance.',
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
      Filter: v.optional(
        v.intersect([
          OperationStatusFilterSchema,
          v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
        ]),
      ),
    }),
  )
  .output(ListAccountAssignmentDeletionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
