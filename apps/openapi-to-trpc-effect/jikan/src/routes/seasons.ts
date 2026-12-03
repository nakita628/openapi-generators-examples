import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnimeSearchSchema, SeasonsSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasonsNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
          ),
          sfw: Schema.optionalKey(Schema.Boolean),
          unapproved: Schema.optionalKey(Schema.Boolean),
          continuing: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnimeSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsYearSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt()),
          season: Schema.String,
          filter: Schema.optionalKey(
            Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
          ),
          sfw: Schema.optionalKey(Schema.Boolean),
          unapproved: Schema.optionalKey(Schema.Boolean),
          continuing: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnimeSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasons: t.procedure.output(Schema.toStandardSchemaV1(SeasonsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeasonsUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Literals(['tv', 'movie', 'ova', 'special', 'ona', 'music']),
          ),
          sfw: Schema.optionalKey(Schema.Boolean),
          unapproved: Schema.optionalKey(Schema.Boolean),
          continuing: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnimeSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
