import { os } from '@orpc/server'
import {
  GetRequestedServiceQuotaChangeRequestSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    description: 'Retrieves information about the specified quota increase request.',
    successDescription: 'Success',
  })
  .input(GetRequestedServiceQuotaChangeRequestSchema)
  .output(GetRequestedServiceQuotaChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
