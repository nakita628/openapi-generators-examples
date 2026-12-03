import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersRouter = t.router({
  getReminders: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            reminders: z
              .array(ReminderSchema)
              .meta({
                description:
                  "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
              })
              .exactOptional(),
          })
          .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReminders: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            reminder_id: z
              .int()
              .meta({ description: 'Unique ID of the scheduled message reminder.\n' })
              .exactOptional(),
          })
          .meta({ examples: [{ msg: '', reminder_id: 42, result: 'success' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemindersReminderId: t.procedure
    .input(z.object({ reminder_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
