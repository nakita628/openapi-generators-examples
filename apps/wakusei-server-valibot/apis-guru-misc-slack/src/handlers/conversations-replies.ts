import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getConversationsReplies = os
  .route({
    method: 'GET',
    path: '/conversations.replies',
    tags: ['conversations'],
    description: 'Retrieve a thread of messages posted to a conversation',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      channel: v.optional(v.string()),
      ts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      latest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      oldest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      inclusive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
        has_more: v.optional(v.boolean()),
        messages: v.array(v.any()),
        ok: DefsOkTrueSchema,
      }),
      v.description('Schema for successful response from conversations.replies method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
