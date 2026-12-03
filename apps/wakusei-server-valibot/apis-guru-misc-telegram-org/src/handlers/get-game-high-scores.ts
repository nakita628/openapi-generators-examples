import { os } from '@orpc/server'
import * as v from 'valibot'
import { GameHighScoreSchema } from '../components'

export const postGetGameHighScores = os
  .route({
    method: 'POST',
    path: '/getGameHighScores',
    description:
      'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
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
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Target user id')),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(GameHighScoreSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
