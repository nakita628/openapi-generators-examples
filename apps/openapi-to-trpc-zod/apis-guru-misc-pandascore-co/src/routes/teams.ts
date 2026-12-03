import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  TeamIDOrSlugSchema,
  TeamSchema,
  TeamsSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      z.object({
        filter: FilterOverTeamsSchema.exactOptional(),
        search: SearchOverTeamsSchema.exactOptional(),
        sort: SortOverTeamsSchema.exactOptional(),
        range: RangeOverTeamsSchema.exactOptional(),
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
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOrSlug: t.procedure
    .input(z.object({ team_id_or_slug: TeamIDOrSlugSchema }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOrSlugLeagues: t.procedure
    .input(
      z.object({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugMatches: t.procedure
    .input(
      z.object({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugSeries: t.procedure
    .input(
      z.object({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugTournaments: t.procedure
    .input(
      z.object({
        team_id_or_slug: TeamIDOrSlugSchema,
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
