import { os } from '@orpc/server'
import { GetDimensionValuesRequestSchema, GetDimensionValuesResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetDimensionValues = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
    description:
      'Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. ',
    successDescription: 'Success',
  })
  .input(GetDimensionValuesRequestSchema)
  .output(GetDimensionValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
