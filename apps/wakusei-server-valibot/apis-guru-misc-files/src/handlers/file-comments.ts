import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      path: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(FileCommentEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(FileCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
