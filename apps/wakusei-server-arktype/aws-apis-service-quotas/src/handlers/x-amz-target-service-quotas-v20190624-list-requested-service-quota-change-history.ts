import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ServiceCode?': type(ServiceCodeSchema).and(
        type('unknown').describe('The service identifier.'),
      ),
      'Status?': type(RequestStatusSchema).and(
        type('unknown').describe('The status of the quota increase request.'),
      ),
    }),
  )
  .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
