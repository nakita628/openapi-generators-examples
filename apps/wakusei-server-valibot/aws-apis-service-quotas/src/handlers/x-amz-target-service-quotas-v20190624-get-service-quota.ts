import { os } from '@orpc/server'
import { GetServiceQuotaRequestSchema, GetServiceQuotaResponseSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624GetServiceQuota = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
    description:
      'Retrieves the applied quota value for the specified quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
    successDescription: 'Success',
  })
  .input(GetServiceQuotaRequestSchema)
  .output(GetServiceQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
