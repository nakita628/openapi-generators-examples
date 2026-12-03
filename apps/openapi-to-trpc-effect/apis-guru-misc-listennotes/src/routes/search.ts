import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ jsonSchemaExamples: ['star wars'] }),
          sort_by_date: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          type: Schema.Literals(['episode', 'podcast', 'curated'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('episode')))
            .annotate({ jsonSchemaExamples: ['episode'] }),
          offset: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          len_min: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          len_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30] }),
          ),
          episode_count_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          episode_count_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          update_freq_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          update_freq_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          genre_ids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['68,82'] })),
          published_before: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1580172454000] }),
          ),
          published_after: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          only_in: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('title,description,author,audio')),
          ).annotate({ jsonSchemaExamples: ['title,description'] }),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
          region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          ocid: Schema.optionalKey(Schema.String),
          ncid: Schema.optionalKey(Schema.String),
          safe_mode: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          unique_podcasts: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
