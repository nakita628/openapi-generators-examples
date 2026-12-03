import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ReminderSchema } from '../components'

export const getReminders = os
  .route({
    method: 'GET',
    path: '/reminders',
    tags: ['reminders'],
    summary: 'Get reminders',
    description:
      'Fetch all [reminders](/help/schedule-a-reminder) for the\ncurrent user.\n\nReminders are messages the user has scheduled to be sent in the\nfuture to themself.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReminders = os
  .route({
    method: 'POST',
    path: '/reminders',
    tags: ['reminders'],
    summary: 'Create a message reminder',
    description:
      'Schedule a reminder to be sent to the current user at the specified time. The reminder will link the relevant message.\n\n**Changes**: New in Zulip 11.0 (feature level 381).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRemindersReminderId = os
  .route({
    method: 'DELETE',
    path: '/reminders/{reminder_id}',
    tags: ['reminders'],
    summary: 'Delete a reminder',
    description:
      'Delete, and therefore cancel sending, a previously [scheduled\nreminder](/help/schedule-a-reminder).\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      reminder_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
