import { os } from '@orpc/server'
import { TagResourceInputSchema } from '../components'

export const postXAmzTargetSimpleWorkflowServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SimpleWorkflowService.TagResource',
    description:
      '<p>Add a tag to a Amazon SWF domain.</p> <note> <p>Amazon SWF supports a maximum of 50 tags per resource.</p> </note>',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
