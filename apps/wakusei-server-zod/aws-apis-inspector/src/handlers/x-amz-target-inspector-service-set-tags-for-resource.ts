import { os } from '@orpc/server'
import { SetTagsForResourceRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceSetTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.SetTagsForResource',
    description:
      'Sets tags (key and value pairs) to the assessment template that is specified by the ARN of the assessment template.',
    successDescription: 'Success',
  })
  .input(SetTagsForResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
