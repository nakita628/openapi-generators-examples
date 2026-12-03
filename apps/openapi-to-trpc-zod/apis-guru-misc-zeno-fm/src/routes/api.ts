import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiV2PodcastsPodcastKey: t.procedure.input(z.object({ podcastKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2PodcastsPodcastKey: t.procedure
    .input(z.object({ podcastKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKey: t.procedure
    .input(z.object({ podcastKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodes: t.procedure
    .input(
      z.object({
        podcastKey: z.string(),
        limit: z.string().default('10').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PodcastsPodcastKeyEpisodesCreate: t.procedure
    .input(z.object({ podcastKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(z.object({ podcastKey: z.string(), episodeKey: z.string() }))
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
      z.object({
        page: z.string().default('1').exactOptional(),
        hitsPerPage: z.string().default('10').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StationsSearch: t.procedure.input(StationSearchParamsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
