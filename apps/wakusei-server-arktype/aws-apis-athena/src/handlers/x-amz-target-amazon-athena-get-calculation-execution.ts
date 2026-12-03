import { os } from '@orpc/server'
import {
  GetCalculationExecutionRequestSchema,
  GetCalculationExecutionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetCalculationExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecution',
    description: 'Describes a previously submitted calculation execution.',
    successDescription: 'Success',
  })
  .input(GetCalculationExecutionRequestSchema)
  .output(GetCalculationExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
