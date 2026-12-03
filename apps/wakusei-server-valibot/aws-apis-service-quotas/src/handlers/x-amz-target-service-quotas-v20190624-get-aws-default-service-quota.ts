import { os } from '@orpc/server'
import {
  GetAWSDefaultServiceQuotaRequestSchema,
  GetAWSDefaultServiceQuotaResponseSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
    description:
      'Retrieves the default value for the specified quota. The default value does not reflect any quota increases.',
    successDescription: 'Success',
  })
  .input(GetAWSDefaultServiceQuotaRequestSchema)
  .output(GetAWSDefaultServiceQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
