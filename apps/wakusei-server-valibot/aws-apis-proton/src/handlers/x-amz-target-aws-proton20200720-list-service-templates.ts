import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListServiceTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServiceTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
    description: 'List service templates with detail data.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListServiceTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
