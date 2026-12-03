import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const setGameScoreRouter = t.router({
  postSetGameScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
            }),
          ),
          disable_edit_message: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the game message should not be automatically edited to include the current scoreboard',
            }),
          ),
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
          score: Schema.Number.check(Schema.isInt()).annotate({
            description: 'New score, must be non-negative',
          }),
          user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Union([
            MessageSchema,
            Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
