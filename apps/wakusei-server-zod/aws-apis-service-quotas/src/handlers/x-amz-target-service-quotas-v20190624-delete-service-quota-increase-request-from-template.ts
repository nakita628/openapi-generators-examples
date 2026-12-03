import { os } from '@orpc/server'
import {
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
    description:
      'Deletes the quota increase request for the specified quota from your quota request template.',
    successDescription: 'Success',
  })
  .input(DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema)
  .output(DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
