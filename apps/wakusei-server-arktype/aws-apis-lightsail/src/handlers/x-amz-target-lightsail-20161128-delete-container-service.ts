import { os } from '@orpc/server'
import {
  DeleteContainerServiceRequestSchema,
  DeleteContainerServiceResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DeleteContainerService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteContainerService',
    description: 'Deletes your Amazon Lightsail container service.',
    successDescription: 'Success',
  })
  .input(DeleteContainerServiceRequestSchema)
  .output(DeleteContainerServiceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
