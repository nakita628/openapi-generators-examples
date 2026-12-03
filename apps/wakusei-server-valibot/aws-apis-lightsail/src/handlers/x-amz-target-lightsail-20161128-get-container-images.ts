import { os } from '@orpc/server'
import { GetContainerImagesRequestSchema, GetContainerImagesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetContainerImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerImages',
    description:
      '<p>Returns the container images that are registered to your Amazon Lightsail container service.</p> <note> <p>If you created a deployment on your Lightsail container service that uses container images from a public registry like Docker Hub, those images are not returned as part of this action. Those images are not registered to your Lightsail container service.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetContainerImagesRequestSchema)
  .output(GetContainerImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
