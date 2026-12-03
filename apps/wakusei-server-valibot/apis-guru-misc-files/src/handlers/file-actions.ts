import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ path: v.string() }))
  .output(v.array(FileUploadPartEntitySchema))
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
  .input(v.object({ path: v.string() }))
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
    v.object({
      path: v.string(),
      preview_size: v.optional(v.string()),
      with_previews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      with_priority_color: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ path: v.string() }))
  .output(FileActionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
