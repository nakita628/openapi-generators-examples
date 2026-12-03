import { os } from '@orpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

export const getFile = os
  .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
  .input(
    z.object({
      purpose: z.enum(['assistant', 'composer-attachment', 'knowledge-base-v2']).exactOptional(),
    }),
  )
  .output(z.array(FileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFile = os
  .route({
    method: 'POST',
    path: '/file',
    tags: ['Files'],
    summary: 'Upload File',
    successStatus: 201,
    successDescription: 'File uploaded successfully',
  })
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileId = os
  .route({ method: 'GET', path: '/file/{id}', tags: ['Files'], summary: 'Get File' })
  .input(z.object({ id: z.uuid() }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileId = os
  .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
  .input(z.object({ id: z.uuid() }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileId = os
  .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .min(1)
        .max(40)
        .meta({ description: 'This is the name of the file. This is just for your own reference.' })
        .exactOptional(),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
