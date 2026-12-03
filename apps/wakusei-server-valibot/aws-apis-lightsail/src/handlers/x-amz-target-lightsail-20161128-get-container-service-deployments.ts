import { os } from '@orpc/server'
import {
  GetContainerServiceDeploymentsRequestSchema,
  GetContainerServiceDeploymentsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetContainerServiceDeployments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments',
    description:
      '<p>Returns the deployments for your Amazon Lightsail container service</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p> <p>The deployments are ordered by version in ascending order. The newest version is listed at the top of the response.</p> <note> <p>A set number of deployments are kept before the oldest one is replaced with the newest one. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetContainerServiceDeploymentsRequestSchema)
  .output(GetContainerServiceDeploymentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
