import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AwsRegionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ServiceCodeSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    description: 'Lists the quota increase requests in the specified quota request template.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ServiceCode?': type(ServiceCodeSchema).and(
        type('unknown').describe('The service identifier.'),
      ),
      'AwsRegion?': type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
    }),
  )
  .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
