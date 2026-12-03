import { os } from '@orpc/server'
import {
  GetCalculationExecutionStatusRequestSchema,
  GetCalculationExecutionStatusResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetCalculationExecutionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
    description: 'Gets the status of a current calculation.',
    successDescription: 'Success',
  })
  .input(GetCalculationExecutionStatusRequestSchema)
  .output(GetCalculationExecutionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
