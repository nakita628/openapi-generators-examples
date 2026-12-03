import { os } from '@orpc/server'
import {
  UpdateContainerServiceRequestSchema,
  UpdateContainerServiceResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128UpdateContainerService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateContainerService',
    description:
      'Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names.',
    successDescription: 'Success',
  })
  .input(UpdateContainerServiceRequestSchema)
  .output(UpdateContainerServiceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
