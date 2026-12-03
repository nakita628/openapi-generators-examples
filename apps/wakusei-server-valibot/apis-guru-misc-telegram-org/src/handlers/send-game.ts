import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postSendGame = os
  .route({
    method: 'POST',
    path: '/sendGame',
    description:
      'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    v.object({
      allow_sending_without_reply: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          ),
        ),
      ),
      chat_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the target chat'),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      game_short_name: v.pipe(
        v.string(),
        v.description(
          'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      reply_to_message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If the message is a reply, ID of the original message'),
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
