import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListRepositoriesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListRepositories',
    description: 'List linked repositories with detail data.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
