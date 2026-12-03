import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    description: 'Retrieves the quota increase requests for the specified service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z
        .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
        .exactOptional(),
      Status: z
        .intersection(
          RequestStatusSchema,
          z.any().meta({ description: 'The status of the quota increase request.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
