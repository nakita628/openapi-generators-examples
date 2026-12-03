import { os } from '@orpc/server'
import {
  StartCalculationExecutionRequestSchema,
  StartCalculationExecutionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaStartCalculationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
    description:
      'Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request.',
    successDescription: 'Success',
  })
  .input(StartCalculationExecutionRequestSchema)
  .output(StartCalculationExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
