import { os } from '@orpc/server'
import { DeleteContainerImageRequestSchema, DeleteContainerImageResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteContainerImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage',
    description:
      'Deletes a container image that is registered to your Amazon Lightsail container service.',
    successDescription: 'Success',
  })
  .input(DeleteContainerImageRequestSchema)
  .output(DeleteContainerImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
