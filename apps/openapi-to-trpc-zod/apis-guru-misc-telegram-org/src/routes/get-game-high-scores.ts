import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GameHighScoreSchema } from '../components'

const t = initTRPC.create()

export const getGameHighScoresRouter = t.router({
  postGetGameHighScores: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
