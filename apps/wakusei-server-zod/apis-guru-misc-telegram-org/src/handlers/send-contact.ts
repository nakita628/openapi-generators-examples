import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const postSendContact = os
  .route({
    method: 'POST',
    path: '/sendContact',
    description:
      'Use this method to send phone contacts. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    z.object({
      allow_sending_without_reply: z
        .boolean()
        .meta({
          description:
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        })
        .exactOptional(),
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      disable_notification: z
        .boolean()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      first_name: z.string().meta({ description: "Contact's first name" }),
      last_name: z.string().meta({ description: "Contact's last name" }).exactOptional(),
      phone_number: z.string().meta({ description: "Contact's phone number" }),
      reply_markup: z
        .union([
          InlineKeyboardMarkupSchema,
          ReplyKeyboardMarkupSchema,
          ReplyKeyboardRemoveSchema,
          ForceReplySchema,
        ])
        .meta({
          description:
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove keyboard or to force a reply from the user.',
        })
        .exactOptional(),
      reply_to_message_id: z
        .int()
        .meta({ description: 'If the message is a reply, ID of the original message' })
        .exactOptional(),
      vcard: z
        .string()
        .meta({
          description:
            'Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
