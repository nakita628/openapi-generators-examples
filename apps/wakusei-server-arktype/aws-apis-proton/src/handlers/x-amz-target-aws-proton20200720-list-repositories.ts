import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRepositoriesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListRepositories',
    description: 'List linked repositories with detail data.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
