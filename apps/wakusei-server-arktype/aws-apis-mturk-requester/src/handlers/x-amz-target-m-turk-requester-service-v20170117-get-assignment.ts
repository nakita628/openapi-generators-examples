import { os } from '@orpc/server'
import { GetAssignmentRequestSchema, GetAssignmentResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117GetAssignment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
    description:
      ' The <code>GetAssignment</code> operation retrieves the details of the specified Assignment. ',
    successDescription: 'Success',
  })
  .input(GetAssignmentRequestSchema)
  .output(GetAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
