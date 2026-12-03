import { os } from '@orpc/server'
import {
  StopCalculationExecutionRequestSchema,
  StopCalculationExecutionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaStopCalculationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.StopCalculationExecution',
    description:
      '<p>Requests the cancellation of a calculation. A <code>StopCalculationExecution</code> call on a calculation that is already in a terminal state (for example, <code>STOPPED</code>, <code>FAILED</code>, or <code>COMPLETED</code>) succeeds but has no effect.</p> <note> <p>Cancelling a calculation is done on a best effort basis. If a calculation cannot be cancelled, you can be charged for its completion. If you are concerned about being charged for a calculation that cannot be cancelled, consider terminating the session in which the calculation is running.</p> </note>',
    successDescription: 'Success',
  })
  .input(StopCalculationExecutionRequestSchema)
  .output(StopCalculationExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
