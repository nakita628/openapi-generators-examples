import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileEntitySchema } from '../components'

export const getFilesPath = os
  .route({
    method: 'GET',
    path: '/files/{path}',
    tags: ['files'],
    summary: 'Download file',
    description: 'Download file',
    successDescription: 'The Files object.',
  })
  .input(
    type({
      path: type('string'),
      'action?': type('string'),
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

export const postFilesPath = os
  .route({
    method: 'POST',
    path: '/files/{path}',
    tags: ['files'],
    summary: 'Upload file',
    description: 'Upload file',
    successStatus: 201,
    successDescription: 'The Files object.',
  })
  .input(type({ path: type('string') }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesPath = os
  .route({
    method: 'DELETE',
    path: '/files/{path}',
    tags: ['files'],
    summary: 'Delete file/folder',
    description: 'Delete file/folder',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      path: type('string'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesPath = os
  .route({
    method: 'PATCH',
    path: '/files/{path}',
    tags: ['files'],
    summary: 'Update file/folder metadata',
    description: 'Update file/folder metadata',
    successDescription: 'The Files object.',
  })
  .input(type({ path: type('string') }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
