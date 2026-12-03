import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getConversationsMembers = os
  .route({
    method: 'GET',
    path: '/conversations.members',
    tags: ['conversations'],
    description: 'Retrieve members of a conversation.',
    successDescription: 'Typical paginated success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      channel: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        members: v.pipe(
          v.array(DefsUserIdSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        response_metadata: v.strictObject({ next_cursor: v.string() }),
      }),
      v.description('Schema for successful response conversations.members method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
