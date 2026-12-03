import { os } from '@orpc/server'
import { DeleteEnvironmentInputSchema, DeleteEnvironmentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720DeleteEnvironment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteEnvironment',
    description: 'Delete an environment.',
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentInputSchema)
  .output(DeleteEnvironmentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
