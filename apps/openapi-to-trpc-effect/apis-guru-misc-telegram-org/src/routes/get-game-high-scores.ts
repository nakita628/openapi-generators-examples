import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GameHighScoreSchema } from '../components'

const t = initTRPC.create()

export const getGameHighScoresRouter = t.router({
  postGetGameHighScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            }),
          ),
          inline_message_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            }),
          ),
          message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
            }),
          ),
          user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Target user id' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Array(GameHighScoreSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
