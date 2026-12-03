import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ path: type('string') }))
  .output(type(FileUploadPartEntitySchema).array())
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
  .input(type({ path: type('string') }))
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
    type({
      path: type('string'),
      'preview_size?': type('string'),
      'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_priority_color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ path: type('string') }))
  .output(FileActionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
