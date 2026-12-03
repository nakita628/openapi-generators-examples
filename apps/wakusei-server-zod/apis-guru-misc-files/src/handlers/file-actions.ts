import { os } from '@orpc/server'
import * as z from 'zod'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

export const postFileActionsBeginUploadPath = os
  .route({
    method: 'POST',
    path: '/file_actions/begin_upload/{path}',
    tags: ['file_actions'],
    summary: 'Begin file upload',
    description: 'Begin file upload',
    successDescription: 'The FileActions object.',
  })
  .input(z.object({ path: z.string() }))
  .output(z.array(FileUploadPartEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileActionsCopyPath = os
  .route({
    method: 'POST',
    path: '/file_actions/copy/{path}',
    tags: ['file_actions'],
    summary: 'Copy file/folder',
    description: 'Copy file/folder',
    successStatus: 201,
    successDescription: 'The FileActions object.',
  })
  .input(z.object({ path: z.string() }))
  .output(FileActionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileActionsMetadataPath = os
  .route({
    method: 'GET',
    path: '/file_actions/metadata/{path}',
    tags: ['file_actions'],
    summary: 'Find file/folder by path',
    description: 'Find file/folder by path',
    successDescription: 'The FileActions object.',
  })
  .input(
    z.object({
      path: z.string(),
      preview_size: z.string().exactOptional(),
      with_previews: z.stringbool().exactOptional(),
      with_priority_color: z.stringbool().exactOptional(),
    }),
  )
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileActionsMovePath = os
  .route({
    method: 'POST',
    path: '/file_actions/move/{path}',
    tags: ['file_actions'],
    summary: 'Move file/folder',
    description: 'Move file/folder',
    successStatus: 201,
    successDescription: 'The FileActions object.',
  })
  .input(z.object({ path: z.string() }))
  .output(FileActionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
