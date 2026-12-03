import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SeasonSchema, TvDetailsSchema, TvResultSchema } from '../components'

const t = initTRPC.create()

export const tvRouter = t.router({
  getTvTvId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvId: Schema.Number.annotate({ jsonSchemaExamples: [76479] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TvDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSeasonSeasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvId: Schema.Number.annotate({ jsonSchemaExamples: [76479] }),
          seasonId: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvId: Schema.Number.annotate({ jsonSchemaExamples: [76479] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvId: Schema.Number.annotate({ jsonSchemaExamples: [76479] }),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            jsonSchemaExamples: [1],
          }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          totalPages: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          totalResults: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          results: Schema.optionalKey(Schema.Array(TvResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tvId: Schema.Number.annotate({ jsonSchemaExamples: [76479] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['The Boys'] })),
          year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2019] })),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
            }),
          ),
          criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [85] })),
          criticsRating: Schema.optionalKey(Schema.Literals(['Rotten', 'Fresh'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
