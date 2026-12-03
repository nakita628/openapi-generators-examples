import { os } from '@orpc/server'
import { DeleteDistributionRequestSchema, DeleteDistributionResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteDistribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteDistribution',
    description: 'Deletes your Amazon Lightsail content delivery network (CDN) distribution.',
    successDescription: 'Success',
  })
  .input(DeleteDistributionRequestSchema)
  .output(DeleteDistributionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
