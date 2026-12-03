import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDeploymentConfigsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006ListDeploymentConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
    description:
      'Lists the deployment configurations with the IAM user or Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(v.object({ nextToken: v.optional(v.string()) }))
  .output(ListDeploymentConfigsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
