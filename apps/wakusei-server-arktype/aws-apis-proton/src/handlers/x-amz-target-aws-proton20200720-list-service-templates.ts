import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServiceTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServiceTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
    description: 'List service templates with detail data.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListServiceTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
