import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ScheduledMessageSchema } from '../components'

const t = initTRPC.create()

export const scheduledMessagesRouter = t.router({
  getScheduledMessages: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            scheduled_messages: z
              .array(ScheduledMessageSchema)
              .meta({
                description:
                  "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                scheduled_messages: [
                  {
                    scheduled_message_id: 27,
                    to: 14,
                    type: 'stream',
                    content: 'Hi',
                    rendered_content: '<p>Hi</p>',
                    topic: 'Introduction',
                    scheduled_delivery_timestamp: 1681662420,
                    failed: false,
                  },
                ],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledMessages: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            scheduled_message_id: z
              .int()
              .meta({
                description:
                  'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', scheduled_message_id: 42, result: 'success' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledMessagesScheduledMessageId: t.procedure
    .input(z.object({ scheduled_message_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScheduledMessagesScheduledMessageId: t.procedure
    .input(z.object({ scheduled_message_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
          })
          .meta({ examples: [{ result: 'success', msg: '' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
