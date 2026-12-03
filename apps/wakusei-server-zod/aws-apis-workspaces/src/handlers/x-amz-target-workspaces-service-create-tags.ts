import { os } from '@orpc/server'
import { CreateTagsRequestSchema, CreateTagsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceCreateTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateTags',
    description: 'Creates the specified tags for the specified WorkSpaces resource.',
    successDescription: 'Success',
  })
  .input(CreateTagsRequestSchema)
  .output(CreateTagsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
