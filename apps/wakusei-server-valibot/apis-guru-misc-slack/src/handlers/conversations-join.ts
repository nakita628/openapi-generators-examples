import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsJoin = os
  .route({
    method: 'POST',
    path: '/conversations.join',
    tags: ['conversations'],
    description: 'Joins an existing conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({
        channel: ObjsConversationSchema,
        ok: DefsOkTrueSchema,
        response_metadata: v.optional(
          v.partial(
            v.object({
              warnings: v.pipe(
                v.array(v.string()),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
            }),
          ),
        ),
        warning: v.optional(v.string()),
      }),
      v.description('Schema for successful response from conversations.join method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
