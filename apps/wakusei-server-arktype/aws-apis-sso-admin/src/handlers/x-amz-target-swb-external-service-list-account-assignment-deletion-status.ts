import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceArn: type(InstanceArnSchema).and(
        type('unknown').describe(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
      'Filter?': type(OperationStatusFilterSchema).and(
        type('unknown').describe('Filters results based on the passed attribute value.'),
      ),
    }),
  )
  .output(ListAccountAssignmentDeletionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
