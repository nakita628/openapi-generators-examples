import { os } from '@orpc/server'
import * as z from 'zod'
import { CommentSchema } from '../components'

export const getCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/comments/{commentId}',
    tags: ['comments'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      commentId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
