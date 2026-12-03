import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRepositoriesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListRepositories',
    description: 'List linked repositories with detail data.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
