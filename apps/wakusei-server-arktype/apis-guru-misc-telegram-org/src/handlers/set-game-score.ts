import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

export const postSetGameScore = os
  .route({
    method: 'POST',
    path: '/setGameScore',
    description:
      "Use this method to set the score of the specified user in a game. On success, if the message was sent by the bot, returns the edited [Message](https://core.telegram.org/bots/api/#message), otherwise returns *True*. Returns an error, if the new score is not greater than the user's current score in the chat and *force* is *False*.",
  })
  .input(
    type({
      'chat_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
      ),
      'disable_edit_message?': type('boolean').describe(
        'Pass True, if the game message should not be automatically edited to include the current scoreboard',
      ),
      'force?': type('boolean').describe(
        'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
      ),
      score: type('number.integer').describe('New score, must be non-negative'),
      user_id: type('number.integer').describe('User identifier'),
    }),
  )
  .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
