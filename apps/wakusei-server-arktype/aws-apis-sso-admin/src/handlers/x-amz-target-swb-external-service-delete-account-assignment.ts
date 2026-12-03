import { os } from '@orpc/server'
import {
  DeleteAccountAssignmentRequestSchema,
  DeleteAccountAssignmentResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceDeleteAccountAssignment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
    description:
      "<p>Deletes a principal's access from a specified AWS account using a specified permission set.</p> <note> <p>After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment deletion request.</p> </note>",
    successDescription: 'Success',
  })
  .input(DeleteAccountAssignmentRequestSchema)
  .output(DeleteAccountAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
