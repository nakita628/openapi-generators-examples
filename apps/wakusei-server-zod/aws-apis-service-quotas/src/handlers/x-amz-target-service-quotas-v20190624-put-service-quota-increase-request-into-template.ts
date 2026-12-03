import { os } from '@orpc/server'
import {
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    description: 'Adds a quota increase request to your quota request template.',
    successDescription: 'Success',
  })
  .input(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema)
  .output(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
