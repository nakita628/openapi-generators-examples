import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      path: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(FileCommentEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(FileCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
