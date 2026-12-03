import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      commentId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
