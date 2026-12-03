import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BracketsSchema,
  FilterOverBracketsSchema,
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  MatchesSchema,
  PlayersSchema,
  RangeOverBracketsSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverBracketsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  ShortTournamentsSchema,
  SortOverBracketsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  StandingsSchema,
  TeamsSchema,
  TournamentIDOrSlugSchema,
  TournamentRostersSchema,
  TournamentSchema,
} from '../components'

const t = initTRPC.create()

export const tournamentsRouter = t.router({
  getTournaments: t.procedure
    .input(
      z.object({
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
  getTournamentsPast: t.procedure
    .input(
      z.object({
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
  getTournamentsRunning: t.procedure
    .input(
      z.object({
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
  getTournamentsUpcoming: t.procedure
    .input(
      z.object({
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
  getTournamentsTournamentIdOrSlug: t.procedure
    .input(z.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugBrackets: t.procedure
    .input(
      z.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        filter: FilterOverBracketsSchema.exactOptional(),
        range: RangeOverBracketsSchema.exactOptional(),
        sort: SortOverBracketsSchema.exactOptional(),
        search: SearchOverBracketsSchema.exactOptional(),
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
    .output(BracketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugMatches: t.procedure
    .input(
      z.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
  getTournamentsTournamentIdOrSlugPlayers: t.procedure
    .input(
      z.object({
        filter: FilterOverPlayersSchema.exactOptional(),
        search: SearchOverPlayersSchema.exactOptional(),
        sort: SortOverPlayersSchema.exactOptional(),
        range: RangeOverPlayersSchema.exactOptional(),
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
        tournament_id_or_slug: z.string(),
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugRosters: t.procedure
    .input(z.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentRostersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugStandings: t.procedure
    .input(
      z.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
    .output(StandingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugTeams: t.procedure
    .input(
      z.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
})
