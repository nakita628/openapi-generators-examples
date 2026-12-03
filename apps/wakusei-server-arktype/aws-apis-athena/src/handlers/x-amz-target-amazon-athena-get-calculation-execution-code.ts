import { os } from '@orpc/server'
import {
  GetCalculationExecutionCodeRequestSchema,
  GetCalculationExecutionCodeResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetCalculationExecutionCode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
    description: 'Retrieves the unencrypted code that was executed for the calculation.',
    successDescription: 'Success',
  })
  .input(GetCalculationExecutionCodeRequestSchema)
  .output(GetCalculationExecutionCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
