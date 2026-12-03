import { os } from '@orpc/server'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720DeleteRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteRepository',
    description: 'De-register and unlink your repository.',
    successDescription: 'Success',
  })
  .input(DeleteRepositoryInputSchema)
  .output(DeleteRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
