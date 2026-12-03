import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GameHighScoreSchema } from '../components'

const t = initTRPC.create()

export const getGameHighScoresRouter = t.router({
  postGetGameHighScores: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
