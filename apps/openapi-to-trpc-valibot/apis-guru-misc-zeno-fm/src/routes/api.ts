import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postApiV2PodcastsSearch: t.procedure.input(PodcastSearchParamsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsPodcastKey: t.procedure.input(v.object({ podcastKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2PodcastsPodcastKey: t.procedure
    .input(v.object({ podcastKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKey: t.procedure
    .input(v.object({ podcastKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodes: t.procedure
    .input(
      v.object({
        podcastKey: v.string(),
        limit: v.optional(v.string(), '10'),
        offset: v.optional(v.string(), '0'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PodcastsPodcastKeyEpisodesCreate: t.procedure
    .input(v.object({ podcastKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(v.object({ podcastKey: v.string(), episodeKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(v.object({ podcastKey: v.string(), episodeKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(v.object({ podcastKey: v.string(), episodeKey: v.string() }))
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
      v.object({ page: v.optional(v.string(), '1'), hitsPerPage: v.optional(v.string(), '10') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StationsSearch: t.procedure.input(StationSearchParamsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
