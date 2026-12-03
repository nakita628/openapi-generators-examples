import { os } from '@orpc/server'
import {
  GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    description:
      'Retrieves information about the specified quota increase request in your quota request template.',
    successDescription: 'Success',
  })
  .input(GetServiceQuotaIncreaseRequestFromTemplateRequestSchema)
  .output(GetServiceQuotaIncreaseRequestFromTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
