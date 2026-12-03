import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersRouter = t.router({
  getReminders: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              reminders: v.pipe(
                v.array(ReminderSchema),
                v.description(
                  "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                reminders: [
                  {
                    reminder_id: 27,
                    to: [6],
                    type: 'private',
                    content: 'Hi',
                    rendered_content: '<p>Hi</p>',
                    scheduled_delivery_timestamp: 1681662420,
                    failed: false,
                    reminder_target_message_id: 42,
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
  postReminders: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              reminder_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique ID of the scheduled message reminder.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', reminder_id: 42, result: 'success' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemindersReminderId: t.procedure
    .input(v.object({ reminder_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
