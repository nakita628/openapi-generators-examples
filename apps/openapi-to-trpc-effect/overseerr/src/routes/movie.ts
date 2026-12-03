import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MovieDetailsSchema, MovieResultSchema } from '../components'

const t = initTRPC.create()

export const movieRouter = t.router({
  getMovieMovieId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.Number.annotate({ jsonSchemaExamples: [337401] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MovieDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.Number.annotate({ jsonSchemaExamples: [337401] }),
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
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movieId: Schema.Number.annotate({ jsonSchemaExamples: [337401] }),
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
          results: Schema.optionalKey(Schema.Array(MovieResultSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ movieId: Schema.Number.annotate({ jsonSchemaExamples: [337401] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] })),
          year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2020] })),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
            }),
          ),
          criticsScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [85] })),
          criticsRating: Schema.optionalKey(
            Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh']),
          ),
          audienceScore: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [65] })),
          audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatingscombined: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ movieId: Schema.Number.annotate({ jsonSchemaExamples: [337401] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rt: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mulan'] })),
              year: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2020] })),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
                }),
              ),
              criticsScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [85] }),
              ),
              criticsRating: Schema.optionalKey(
                Schema.Literals(['Rotten', 'Fresh', 'Certified Fresh']),
              ),
              audienceScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [65] }),
              ),
              audienceRating: Schema.optionalKey(Schema.Literals(['Spilled', 'Upright'])),
            }),
          ),
          imdb: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['I am Legend'] }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://www.imdb.com/title/tt0480249'],
                }),
              ),
              criticsScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [6.5] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
