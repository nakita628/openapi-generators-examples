import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ScheduledMessageSchema } from '../components'

const t = initTRPC.create()

export const scheduledMessagesRouter = t.router({
  getScheduledMessages: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              scheduled_messages: v.pipe(
                v.array(ScheduledMessageSchema),
                v.description(
                  "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledMessages: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              scheduled_message_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
                ),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', scheduled_message_id: 42, result: 'success' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledMessagesScheduledMessageId: t.procedure
    .input(v.object({ scheduled_message_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScheduledMessagesScheduledMessageId: t.procedure
    .input(v.object({ scheduled_message_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
            }),
          ),
          v.metadata({ examples: [{ result: 'success', msg: '' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
