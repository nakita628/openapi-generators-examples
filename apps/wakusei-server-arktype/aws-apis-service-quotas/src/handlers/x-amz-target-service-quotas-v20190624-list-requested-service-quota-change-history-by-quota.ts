import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
  QuotaCodeSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota',
    description: 'Retrieves the quota increase requests for the specified quota.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
      QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
      'Status?': type(RequestStatusSchema).and(
        type('unknown').describe('The status value of the quota increase request.'),
      ),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
