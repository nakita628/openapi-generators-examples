import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatScheduledMessagesListRouter = t.router({
  getChatScheduledMessagesList: t.procedure
    .input(
      z.object({
        channel: z.string().exactOptional(),
        latest: z.number().exactOptional(),
        oldest: z.number().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          ok: DefsOkTrueSchema,
          response_metadata: z.strictObject({ next_cursor: z.string() }),
          scheduled_messages: z.array(
            z.strictObject({
              channel_id: DefsChannelIdSchema,
              date_created: z.int(),
              id: z.string().regex(/^[Q][A-Z0-9]{8,}$/),
              post_at: z.int(),
              text: z.string().exactOptional(),
            }),
          ),
        })
        .meta({
          description: 'Schema for successful response from chat.scheduledMessages.list method',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
