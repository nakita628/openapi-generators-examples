import { os } from '@orpc/server'
import {
  CreateDeploymentConfigInputSchema,
  CreateDeploymentConfigOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006CreateDeploymentConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentConfig',
    description: ' Creates a deployment configuration. ',
    successDescription: 'Success',
  })
  .input(CreateDeploymentConfigInputSchema)
  .output(CreateDeploymentConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
