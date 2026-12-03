import { os } from '@orpc/server'
import { UpdateDistributionRequestSchema, UpdateDistributionResultSchema } from '../components'

export const postXAmzTargetLightsail20161128UpdateDistribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
    description:
      '<p>Updates an existing Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Use this action to update the configuration of your existing distribution.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDistributionRequestSchema)
  .output(UpdateDistributionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
