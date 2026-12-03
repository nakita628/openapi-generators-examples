import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    description: 'List environment templates.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListEnvironmentTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
