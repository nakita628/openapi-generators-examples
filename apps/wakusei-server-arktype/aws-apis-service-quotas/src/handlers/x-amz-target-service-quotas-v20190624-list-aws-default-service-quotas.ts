import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAWSDefaultServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    description:
      'Lists the default values for the quotas for the specified AWS service. A default value does not reflect any quota increases.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceCode: type(ServiceCodeSchema).and(type('unknown').describe('The service identifier.')),
    }),
  )
  .output(ListAWSDefaultServiceQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
