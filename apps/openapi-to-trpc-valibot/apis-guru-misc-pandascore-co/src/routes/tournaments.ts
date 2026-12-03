import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        filter: v.optional(FilterOverShortTournamentsSchema),
        search: v.optional(SearchOverShortTournamentsSchema),
        sort: v.optional(SortOverShortTournamentsSchema),
        range: v.optional(RangeOverShortTournamentsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsPast: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverShortTournamentsSchema),
        search: v.optional(SearchOverShortTournamentsSchema),
        sort: v.optional(SortOverShortTournamentsSchema),
        range: v.optional(RangeOverShortTournamentsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsRunning: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverShortTournamentsSchema),
        search: v.optional(SearchOverShortTournamentsSchema),
        sort: v.optional(SortOverShortTournamentsSchema),
        range: v.optional(RangeOverShortTournamentsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsUpcoming: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverShortTournamentsSchema),
        search: v.optional(SearchOverShortTournamentsSchema),
        sort: v.optional(SortOverShortTournamentsSchema),
        range: v.optional(RangeOverShortTournamentsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlug: t.procedure
    .input(v.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugBrackets: t.procedure
    .input(
      v.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        filter: v.optional(FilterOverBracketsSchema),
        range: v.optional(RangeOverBracketsSchema),
        sort: v.optional(SortOverBracketsSchema),
        search: v.optional(SearchOverBracketsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(BracketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugMatches: t.procedure
    .input(
      v.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        filter: v.optional(FilterOverMatchesSchema),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(SortOverMatchesSchema),
        range: v.optional(RangeOverMatchesSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugPlayers: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverPlayersSchema),
        search: v.optional(SearchOverPlayersSchema),
        sort: v.optional(SortOverPlayersSchema),
        range: v.optional(RangeOverPlayersSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
        tournament_id_or_slug: v.string(),
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugRosters: t.procedure
    .input(v.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentRostersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugStandings: t.procedure
    .input(
      v.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(StandingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugTeams: t.procedure
    .input(
      v.object({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        filter: v.optional(FilterOverTeamsSchema),
        search: v.optional(SearchOverTeamsSchema),
        sort: v.optional(SortOverTeamsSchema),
        range: v.optional(RangeOverTeamsSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
