import { os } from '@orpc/server'
import { GetEnvironmentInputSchema, GetEnvironmentOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetEnvironment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetEnvironment',
    description: 'Get detailed data for an environment.',
    successDescription: 'Success',
  })
  .input(GetEnvironmentInputSchema)
  .output(GetEnvironmentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
