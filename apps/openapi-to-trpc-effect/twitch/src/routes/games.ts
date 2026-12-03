import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGamesResponseSchema, GetTopGamesResponseSchema } from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTopGamesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          igdb_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGamesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
