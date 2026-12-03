import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  LeagueIDOrSlugSchema,
  LeagueSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure
    .input(
      z.object({
        search: SearchOverLeaguesSchema.exactOptional(),
        sort: SortOverLeaguesSchema.exactOptional(),
        range: RangeOverLeaguesSchema.exactOptional(),
        filter: FilterOverLeaguesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(LeaguesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlug: t.procedure
    .input(z.object({ league_id_or_slug: LeagueIDOrSlugSchema }))
    .output(LeagueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatches: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverMatchesSchema.exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: SortOverMatchesSchema.exactOptional(),
        range: RangeOverMatchesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesPast: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverMatchesSchema.exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: SortOverMatchesSchema.exactOptional(),
        range: RangeOverMatchesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesRunning: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverMatchesSchema.exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: SortOverMatchesSchema.exactOptional(),
        range: RangeOverMatchesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesUpcoming: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverMatchesSchema.exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: SortOverMatchesSchema.exactOptional(),
        range: RangeOverMatchesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugSeries: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverSeriesSchema.exactOptional(),
        search: SearchOverSeriesSchema.exactOptional(),
        sort: SortOverSeriesSchema.exactOptional(),
        range: RangeOverSeriesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugTournaments: t.procedure
    .input(
      z.object({
        league_id_or_slug: LeagueIDOrSlugSchema,
        filter: FilterOverShortTournamentsSchema.exactOptional(),
        search: SearchOverShortTournamentsSchema.exactOptional(),
        sort: SortOverShortTournamentsSchema.exactOptional(),
        range: RangeOverShortTournamentsSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
