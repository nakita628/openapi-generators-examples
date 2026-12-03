import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postSendGame = os
  .route({
    method: 'POST',
    path: '/sendGame',
    description:
      'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    type({
      'allow_sending_without_reply?': type('boolean').describe(
        'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      ),
      chat_id: type('number.integer').describe('Unique identifier for the target chat'),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      game_short_name: type('string').describe(
        'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
      'reply_to_message_id?': type('number.integer').describe(
        'If the message is a reply, ID of the original message',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
