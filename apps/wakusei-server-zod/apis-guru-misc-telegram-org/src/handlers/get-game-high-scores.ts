import { os } from '@orpc/server'
import * as z from 'zod'
import { GameHighScoreSchema } from '../components'

export const postGetGameHighScores = os
  .route({
    method: 'POST',
    path: '/getGameHighScores',
    description:
      'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
  })
  .input(
    z.object({
      chat_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Target user id' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.array(GameHighScoreSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
