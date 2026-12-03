import { os } from '@orpc/server'
import * as z from 'zod'
import { FileCommentEntitySchema } from '../components'

export const postFileComments = os
  .route({
    method: 'POST',
    path: '/file_comments',
    tags: ['file_comments'],
    summary: 'Create File Comment',
    description: 'Create File Comment',
    successStatus: 201,
    successDescription: 'The FileComments object.',
  })
  .output(FileCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileCommentsFilesPath = os
  .route({
    method: 'GET',
    path: '/file_comments/files/{path}',
    tags: ['file_comments'],
    summary: 'List File Comments by path',
    description: 'List File Comments by path',
    successDescription: 'A list of FileComments objects.',
  })
  .input(
    z.object({
      path: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(FileCommentEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileCommentsId = os
  .route({
    method: 'DELETE',
    path: '/file_comments/{id}',
    tags: ['file_comments'],
    summary: 'Delete File Comment',
    description: 'Delete File Comment',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileCommentsId = os
  .route({
    method: 'PATCH',
    path: '/file_comments/{id}',
    tags: ['file_comments'],
    summary: 'Update File Comment',
    description: 'Update File Comment',
    successDescription: 'The FileComments object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(FileCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
