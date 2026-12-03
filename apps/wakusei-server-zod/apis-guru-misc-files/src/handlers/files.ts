import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      path: z.string(),
      action: z.string().exactOptional(),
      preview_size: z.string().exactOptional(),
      with_previews: z.stringbool().exactOptional(),
      with_priority_color: z.stringbool().exactOptional(),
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
  .input(z.object({ path: z.string() }))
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
  .input(z.object({ path: z.string(), recursive: z.stringbool().exactOptional() }))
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
  .input(z.object({ path: z.string() }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
