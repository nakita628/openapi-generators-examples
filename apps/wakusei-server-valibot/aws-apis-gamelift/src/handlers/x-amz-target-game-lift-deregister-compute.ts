import { os } from '@orpc/server'
import { DeregisterComputeInputSchema, DeregisterComputeOutputSchema } from '../components'

export const postXAmzTargetGameLiftDeregisterCompute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeregisterCompute',
    description:
      'Removes a compute resource from the specified fleet. Deregister your compute resources before you delete the compute.',
    successDescription: 'Success',
  })
  .input(DeregisterComputeInputSchema)
  .output(DeregisterComputeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
