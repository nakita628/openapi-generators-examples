import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListTagsForResource',
    description: 'Lists the tags applied to an WorkMail organization resource.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
