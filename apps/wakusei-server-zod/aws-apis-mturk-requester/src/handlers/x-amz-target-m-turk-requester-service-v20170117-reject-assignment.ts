import { os } from '@orpc/server'
import { RejectAssignmentRequestSchema, RejectAssignmentResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    description:
      '<p> The <code>RejectAssignment</code> operation rejects the results of a completed assignment. </p> <p> You can include an optional feedback message with the rejection, which the Worker can see in the Status section of the web site. When you include a feedback message with the rejection, it helps the Worker understand why the assignment was rejected, and can improve the quality of the results the Worker submits in the future. </p> <p> Only the Requester who created the HIT can reject an assignment for the HIT. </p>',
    successDescription: 'Success',
  })
  .input(RejectAssignmentRequestSchema)
  .output(RejectAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
