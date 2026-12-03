import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDeploymentConfigsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeploymentConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
    description:
      'Lists the deployment configurations with the IAM user or Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional() }))
  .output(ListDeploymentConfigsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
