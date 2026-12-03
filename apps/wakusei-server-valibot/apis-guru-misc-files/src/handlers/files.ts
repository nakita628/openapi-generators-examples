import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      path: v.string(),
      action: v.optional(v.string()),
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
  .input(v.object({ path: v.string() }))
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
    v.object({
      path: v.string(),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ path: v.string() }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
