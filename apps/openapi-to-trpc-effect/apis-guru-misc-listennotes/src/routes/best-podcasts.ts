import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BestPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const bestPodcastsRouter = t.router({
  getBestPodcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genre_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [93] })),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
          region: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('us'))).annotate({
            jsonSchemaExamples: ['us'],
          }),
          publisher_region: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          sort: Schema.Literals([
            'recent_added_first',
            'oldest_added_first',
            'recent_published_first',
            'oldest_published_first',
            'listen_score',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('recent_added_first'))),
          safe_mode: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BestPodcastsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
