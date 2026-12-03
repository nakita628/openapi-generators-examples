import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatScheduledMessagesListRouter = t.router({
  getChatScheduledMessagesList: t.procedure
    .input(
      v.partial(
        v.object({
          channel: v.string(),
          latest: v.number(),
          oldest: v.number(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
