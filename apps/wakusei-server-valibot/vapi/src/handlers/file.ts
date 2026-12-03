import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileSchema } from '../components'

export const getFile = os
  .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
  .input(
    v.object({
      purpose: v.optional(v.picklist(['assistant', 'composer-attachment', 'knowledge-base-v2'])),
    }),
  )
  .output(v.array(FileSchema))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileId = os
  .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileId = os
  .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description('This is the name of the file. This is just for your own reference.'),
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
