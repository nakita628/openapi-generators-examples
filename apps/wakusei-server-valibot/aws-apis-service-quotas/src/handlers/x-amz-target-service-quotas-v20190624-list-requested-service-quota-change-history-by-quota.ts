import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      QuotaCode: v.intersect([
        QuotaCodeSchema,
        v.pipe(v.any(), v.description('The quota identifier.')),
      ]),
      Status: v.optional(
        v.intersect([
          RequestStatusSchema,
          v.pipe(v.any(), v.description('The status value of the quota increase request.')),
        ]),
      ),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
