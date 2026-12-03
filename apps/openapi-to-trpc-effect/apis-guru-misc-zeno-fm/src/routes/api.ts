import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2PodcastsCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PodcastsCreate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PodcastsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(PodcastSearchParamsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PodcastsPodcastKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          podcastKey: Schema.String,
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('10'))),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PodcastsPodcastKeyEpisodesCreate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StationsCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsGenres: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          hitsPerPage: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('10'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StationsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(StationSearchParamsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
