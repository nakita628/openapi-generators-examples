import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplates',
    description: 'List environment templates.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListEnvironmentTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
