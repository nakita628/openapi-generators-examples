import { os } from '@orpc/server'
import { ListConfigurationsRequestSchema, ListConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101ListConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
    description:
      'Retrieves a list of configuration items as specified by the value passed to the required parameter <code>configurationType</code>. Optional filtering may be applied to refine search results.',
    successDescription: 'Success',
  })
  .input(ListConfigurationsRequestSchema)
  .output(ListConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
