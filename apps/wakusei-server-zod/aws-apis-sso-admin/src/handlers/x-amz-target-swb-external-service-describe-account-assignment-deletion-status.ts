import { os } from '@orpc/server'
import {
  DescribeAccountAssignmentDeletionStatusRequestSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    description: 'Describes the status of the assignment deletion request.',
    successDescription: 'Success',
  })
  .input(DescribeAccountAssignmentDeletionStatusRequestSchema)
  .output(DescribeAccountAssignmentDeletionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
