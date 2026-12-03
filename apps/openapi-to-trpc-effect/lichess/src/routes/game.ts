import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GameJsonSchema, GamePgnSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameExportGameId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          moves: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pgnInJson: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          clocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          evals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          accuracy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          opening: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          division: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          literate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          withBookmarked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([GamePgnSchema, GameJsonSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
