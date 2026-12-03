import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

export const getConversationsHistory = os
  .route({
    method: 'GET',
    path: '/conversations.history',
    tags: ['conversations'],
    description: "Fetches a conversation's history of messages and events.",
    successDescription: "Typical success response containing a channel's messages",
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      channel: v.optional(v.string()),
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
        channel_actions_count: v.pipe(v.number(), v.integer()),
        channel_actions_ts: v.any(),
        has_more: v.boolean(),
        messages: v.pipe(
          v.array(ObjsMessageSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        pin_count: v.pipe(v.number(), v.integer()),
      }),
      v.description('Schema for successful response from conversations.history method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
