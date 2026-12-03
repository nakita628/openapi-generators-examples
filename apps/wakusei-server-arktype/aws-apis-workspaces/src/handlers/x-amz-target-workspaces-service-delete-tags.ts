import { os } from '@orpc/server'
import { DeleteTagsRequestSchema, DeleteTagsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDeleteTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteTags',
    description: 'Deletes the specified tags from the specified WorkSpaces resource.',
    successDescription: 'Success',
  })
  .input(DeleteTagsRequestSchema)
  .output(DeleteTagsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
