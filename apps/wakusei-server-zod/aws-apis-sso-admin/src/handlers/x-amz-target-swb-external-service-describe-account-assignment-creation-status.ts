import { os } from '@orpc/server'
import {
  DescribeAccountAssignmentCreationStatusRequestSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    description: 'Describes the status of the assignment creation request.',
    successDescription: 'Success',
  })
  .input(DescribeAccountAssignmentCreationStatusRequestSchema)
  .output(DescribeAccountAssignmentCreationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
