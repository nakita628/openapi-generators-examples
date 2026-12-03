import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
