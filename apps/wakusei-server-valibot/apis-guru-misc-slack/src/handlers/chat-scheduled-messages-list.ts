import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

export const getChatScheduledMessagesList = os
  .route({
    method: 'GET',
    path: '/chat.scheduledMessages.list',
    tags: ['chat.scheduledMessages', 'chat'],
    description: 'Returns a list of scheduled messages.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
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
        ok: DefsOkTrueSchema,
        response_metadata: v.strictObject({ next_cursor: v.string() }),
        scheduled_messages: v.array(
          v.strictObject({
            channel_id: DefsChannelIdSchema,
            date_created: v.pipe(v.number(), v.integer()),
            id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
            post_at: v.pipe(v.number(), v.integer()),
            text: v.optional(v.string()),
          }),
        ),
      }),
      v.description('Schema for successful response from chat.scheduledMessages.list method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
