import { os } from '@orpc/server'
import * as v from 'valibot'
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
