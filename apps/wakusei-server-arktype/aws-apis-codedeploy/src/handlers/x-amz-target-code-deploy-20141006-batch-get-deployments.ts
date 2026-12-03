import { os } from '@orpc/server'
import { BatchGetDeploymentsInputSchema, BatchGetDeploymentsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetDeployments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeployments',
    description:
      'Gets information about one or more deployments. The maximum number of deployments that can be returned is 25.',
    successDescription: 'Success',
  })
  .input(BatchGetDeploymentsInputSchema)
  .output(BatchGetDeploymentsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
