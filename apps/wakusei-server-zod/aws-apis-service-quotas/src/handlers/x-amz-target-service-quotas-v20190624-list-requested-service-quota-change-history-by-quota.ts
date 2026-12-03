import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z.intersection(
        ServiceCodeSchema,
        z.any().meta({ description: 'The service identifier.' }),
      ),
      QuotaCode: z.intersection(
        QuotaCodeSchema,
        z.any().meta({ description: 'The quota identifier.' }),
      ),
      Status: z
        .intersection(
          RequestStatusSchema,
          z.any().meta({ description: 'The status value of the quota increase request.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
