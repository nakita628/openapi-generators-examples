import { os } from '@orpc/server'
import {
  RegisterContainerImageRequestSchema,
  RegisterContainerImageResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128RegisterContainerImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage',
    description:
      '<p>Registers a container image to your Amazon Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(RegisterContainerImageRequestSchema)
  .output(RegisterContainerImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
