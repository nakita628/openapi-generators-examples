import { os } from '@orpc/server'
import {
  CreateContainerServiceRequestSchema,
  CreateContainerServiceResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateContainerService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateContainerService',
    description:
      '<p>Creates an Amazon Lightsail container service.</p> <p>A Lightsail container service is a compute resource to which you can deploy containers. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-services">Container services in Amazon Lightsail</a> in the <i>Lightsail Dev Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateContainerServiceRequestSchema)
  .output(CreateContainerServiceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
