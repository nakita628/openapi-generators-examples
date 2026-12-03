import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema, ScheduledMessageSchema } from '../components'

export const getScheduledMessages = os
  .route({
    method: 'GET',
    path: '/scheduled_messages',
    tags: ['scheduled_messages'],
    summary: 'Get scheduled messages',
    description:
      'Fetch all [scheduled messages](/help/schedule-a-message) for\nthe current user.\n\nScheduled messages are messages the user has scheduled to be\nsent in the future via the send later feature.\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduledMessages = os
  .route({
    method: 'POST',
    path: '/scheduled_messages',
    tags: ['scheduled_messages'],
    summary: 'Create a scheduled message',
    description:
      'Create a new [scheduled message](/help/schedule-a-message).\n\n**Changes**: In Zulip 7.0 (feature level 184), moved support for\n[editing a scheduled message](/api/update-scheduled-message) to a\nseparate API endpoint, which removed the `scheduled_message_id`\nparameter from this endpoint.\n\nNew in Zulip 7.0 (feature level 179).\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduledMessagesScheduledMessageId = os
  .route({
    method: 'DELETE',
    path: '/scheduled_messages/{scheduled_message_id}',
    tags: ['scheduled_messages'],
    summary: 'Delete a scheduled message',
    description:
      'Delete, and therefore cancel sending, a previously [scheduled\nmessage](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 173).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      scheduled_message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScheduledMessagesScheduledMessageId = os
  .route({
    method: 'PATCH',
    path: '/scheduled_messages/{scheduled_message_id}',
    tags: ['scheduled_messages'],
    summary: 'Edit a scheduled message',
    description:
      'Edit an existing [scheduled message](/help/schedule-a-message).\n\n**Changes**: New in Zulip 7.0 (feature level 184).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      scheduled_message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
