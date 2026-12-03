import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      channel: z.string().exactOptional(),
      latest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      oldest: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
