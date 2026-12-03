import { os } from '@orpc/server'
import {
  CreateContainerServiceDeploymentRequestSchema,
  CreateContainerServiceDeploymentResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateContainerServiceDeployment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment',
    description:
      '<p>Creates a deployment for your Amazon Lightsail container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p> <p>You can deploy containers to your container service using container images from a public registry such as Amazon ECR Public, or from your local machine. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-container-images">Creating container images for your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateContainerServiceDeploymentRequestSchema)
  .output(CreateContainerServiceDeploymentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
