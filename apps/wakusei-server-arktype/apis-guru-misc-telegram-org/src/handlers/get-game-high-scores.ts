import { os } from '@orpc/server'
import { type } from 'arktype'
import { GameHighScoreSchema } from '../components'

export const postGetGameHighScores = os
  .route({
    method: 'POST',
    path: '/getGameHighScores',
    description:
      'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
  })
  .input(
    type({
      'chat_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
      ),
      user_id: type('number.integer').describe('Target user id'),
    }),
  )
  .output(type({ ok: 'boolean', result: type(GameHighScoreSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
