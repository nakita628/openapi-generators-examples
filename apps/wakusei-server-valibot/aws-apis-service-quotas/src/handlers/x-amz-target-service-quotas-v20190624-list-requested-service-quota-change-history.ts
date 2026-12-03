import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceCode: v.optional(
        v.intersect([ServiceCodeSchema, v.pipe(v.any(), v.description('The service identifier.'))]),
      ),
      Status: v.optional(
        v.intersect([
          RequestStatusSchema,
          v.pipe(v.any(), v.description('The status of the quota increase request.')),
        ]),
      ),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
