import { os } from '@orpc/server'
import { DeleteDeploymentConfigInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006DeleteDeploymentConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig',
    description:
      '<p>Deletes a deployment configuration.</p> <note> <p>A deployment configuration cannot be deleted if it is currently in use. Predefined configurations cannot be deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteDeploymentConfigInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
