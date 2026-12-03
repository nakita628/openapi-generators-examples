import { os } from '@orpc/server'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchCheckLayerAvailability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
    description:
      '<p>Checks the availability of one or more image layers in a repository.</p> <p>When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(BatchCheckLayerAvailabilityRequestSchema)
  .output(BatchCheckLayerAvailabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
