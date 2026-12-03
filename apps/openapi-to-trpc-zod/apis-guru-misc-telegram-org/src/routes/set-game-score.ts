import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const setGameScoreRouter = t.router({
  postSetGameScore: t.procedure
    .input(
      z.object({
        chat_id: z
          .int()
          .meta({
            description:
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          })
          .exactOptional(),
        disable_edit_message: z
          .boolean()
          .meta({
            description:
              'Pass True, if the game message should not be automatically edited to include the current scoreboard',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({
            description:
              'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
        score: z.int().meta({ description: 'New score, must be non-negative' }),
        user_id: z.int().meta({ description: 'User identifier' }),
      }),
    )
    .output(
      z.object({
        ok: z.boolean().default(true),
        result: z.union([MessageSchema, z.boolean().default(true)]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
