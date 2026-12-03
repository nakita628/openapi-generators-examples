import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    description: 'List environment templates.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListEnvironmentTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
