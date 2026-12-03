import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServiceQuotas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    description:
      'Lists the applied quota values for the specified AWS service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
    }),
  )
  .output(ListServiceQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
