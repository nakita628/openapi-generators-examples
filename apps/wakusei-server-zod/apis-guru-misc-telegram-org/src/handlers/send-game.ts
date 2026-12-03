import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postSendGame = os
  .route({
    method: 'POST',
    path: '/sendGame',
    description:
      'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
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
      chat_id: z.int().meta({ description: 'Unique identifier for the target chat' }),
      disable_notification: z
        .boolean()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      game_short_name: z
        .string()
        .meta({
          description:
            'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
        }),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
      reply_to_message_id: z
        .int()
        .meta({ description: 'If the message is a reply, ID of the original message' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
