import { os } from '@orpc/server'
import { GetRepositoryInputSchema, GetRepositoryOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetRepository',
    description: 'Get detail data for a linked repository.',
    successDescription: 'Success',
  })
  .input(GetRepositoryInputSchema)
  .output(GetRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
