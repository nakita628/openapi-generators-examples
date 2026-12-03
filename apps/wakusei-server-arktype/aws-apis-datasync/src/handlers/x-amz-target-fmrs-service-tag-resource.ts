import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.TagResource',
    description:
      '<p>Applies a <i>tag</i> to an Amazon Web Services resource. Tags are key-value pairs that can help you manage, filter, and search for your resources.</p> <p>These include DataSync resources, such as locations, tasks, and task executions.</p>',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
