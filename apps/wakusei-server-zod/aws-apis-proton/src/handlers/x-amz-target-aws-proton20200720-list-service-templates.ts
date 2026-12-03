import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServiceTemplatesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServiceTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
    description: 'List service templates with detail data.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListServiceTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
