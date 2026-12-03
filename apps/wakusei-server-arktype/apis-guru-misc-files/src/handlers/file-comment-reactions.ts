import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileCommentReactionEntitySchema } from '../components'

export const postFileCommentReactions = os
  .route({
    method: 'POST',
    path: '/file_comment_reactions',
    tags: ['file_comment_reactions'],
    summary: 'Create File Comment Reaction',
    description: 'Create File Comment Reaction',
    successStatus: 201,
    successDescription: 'The FileCommentReactions object.',
  })
  .output(FileCommentReactionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileCommentReactionsId = os
  .route({
    method: 'DELETE',
    path: '/file_comment_reactions/{id}',
    tags: ['file_comment_reactions'],
    summary: 'Delete File Comment Reaction',
    description: 'Delete File Comment Reaction',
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
