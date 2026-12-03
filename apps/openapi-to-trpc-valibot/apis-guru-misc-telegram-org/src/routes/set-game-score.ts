import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const setGameScoreRouter = t.router({
  postSetGameScore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
