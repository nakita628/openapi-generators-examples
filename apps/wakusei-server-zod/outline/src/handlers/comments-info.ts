import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

export const postCommentsInfo = os
  .route({
    method: 'POST',
    path: '/comments.info',
    tags: ['Comments'],
    summary: 'Retrieve a comment',
    description: 'Retrieve a comment',
  })
  .input(
    z.object({
      id: z.uuid(),
      includeAnchorText: z
        .boolean()
        .meta({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: CommentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
