import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EpisodeFullSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  postEpisodes: t.procedure
    .output(Schema.toStandardSchemaV1(GetEpisodesInBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['6b6d65930c5a4f71b254465871fed370'] }),
          show_transcript: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          safe_mode: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEpisodeRecommendationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
