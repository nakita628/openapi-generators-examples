import { os } from '@orpc/server'
import { ListTagsRequestSchema, ListTagsResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218ListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.ListTags',
    description: 'Returns a list of tags that are applied to the specified stack or layer.',
    successDescription: 'Success',
  })
  .input(ListTagsRequestSchema)
  .output(ListTagsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
