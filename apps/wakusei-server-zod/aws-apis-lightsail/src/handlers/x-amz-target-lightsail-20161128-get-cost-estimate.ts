import { os } from '@orpc/server'
import { GetCostEstimateRequestSchema, GetCostEstimateResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetCostEstimate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetCostEstimate',
    description:
      'Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted.',
    successDescription: 'Success',
  })
  .input(GetCostEstimateRequestSchema)
  .output(GetCostEstimateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
