import { os } from '@orpc/server'
import {
  RequestServiceQuotaIncreaseRequestSchema,
  RequestServiceQuotaIncreaseResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
    description: 'Submits a quota increase request for the specified quota.',
    successDescription: 'Success',
  })
  .input(RequestServiceQuotaIncreaseRequestSchema)
  .output(RequestServiceQuotaIncreaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
