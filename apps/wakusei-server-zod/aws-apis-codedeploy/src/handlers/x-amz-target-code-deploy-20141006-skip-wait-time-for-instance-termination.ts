import { os } from '@orpc/server'
import { SkipWaitTimeForInstanceTerminationInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
    description:
      'In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(SkipWaitTimeForInstanceTerminationInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
