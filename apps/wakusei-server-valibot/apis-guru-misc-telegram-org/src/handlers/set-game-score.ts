import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

export const postSetGameScore = os
  .route({
    method: 'POST',
    path: '/setGameScore',
    description:
      "Use this method to set the score of the specified user in a game. On success, if the message was sent by the bot, returns the edited [Message](https://core.telegram.org/bots/api/#message), otherwise returns *True*. Returns an error, if the new score is not greater than the user's current score in the chat and *force* is *False*.",
  })
  .input(
    v.object({
      chat_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          ),
        ),
      ),
      disable_edit_message: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
          ),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
          ),
        ),
      ),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
      ),
      message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
          ),
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('New score, must be non-negative'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
    }),
  )
  .output(
    v.object({
      ok: v.optional(v.boolean(), true),
      result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
