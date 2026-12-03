import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverShortTournamentsSchema),
          search: Schema.optionalKey(SearchOverShortTournamentsSchema),
          sort: Schema.optionalKey(SortOverShortTournamentsSchema),
          range: Schema.optionalKey(RangeOverShortTournamentsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShortTournamentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsPast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverShortTournamentsSchema),
          search: Schema.optionalKey(SearchOverShortTournamentsSchema),
          sort: Schema.optionalKey(SortOverShortTournamentsSchema),
          range: Schema.optionalKey(RangeOverShortTournamentsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShortTournamentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsRunning: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverShortTournamentsSchema),
          search: Schema.optionalKey(SearchOverShortTournamentsSchema),
          sort: Schema.optionalKey(SortOverShortTournamentsSchema),
          range: Schema.optionalKey(RangeOverShortTournamentsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShortTournamentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverShortTournamentsSchema),
          search: Schema.optionalKey(SearchOverShortTournamentsSchema),
          sort: Schema.optionalKey(SortOverShortTournamentsSchema),
          range: Schema.optionalKey(RangeOverShortTournamentsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShortTournamentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tournament_id_or_slug: TournamentIDOrSlugSchema })),
    )
    .output(Schema.toStandardSchemaV1(TournamentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugBrackets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournament_id_or_slug: TournamentIDOrSlugSchema,
          filter: Schema.optionalKey(FilterOverBracketsSchema),
          range: Schema.optionalKey(RangeOverBracketsSchema),
          sort: Schema.optionalKey(SortOverBracketsSchema),
          search: Schema.optionalKey(SearchOverBracketsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BracketsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournament_id_or_slug: TournamentIDOrSlugSchema,
          filter: Schema.optionalKey(FilterOverMatchesSchema),
          search: Schema.optionalKey(SearchOverMatchesSchema),
          sort: Schema.optionalKey(SortOverMatchesSchema),
          range: Schema.optionalKey(RangeOverMatchesSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverPlayersSchema),
          search: Schema.optionalKey(SearchOverPlayersSchema),
          sort: Schema.optionalKey(SortOverPlayersSchema),
          range: Schema.optionalKey(RangeOverPlayersSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          tournament_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugRosters: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tournament_id_or_slug: TournamentIDOrSlugSchema })),
    )
    .output(Schema.toStandardSchemaV1(TournamentRostersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugStandings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournament_id_or_slug: TournamentIDOrSlugSchema,
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StandingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tournament_id_or_slug: TournamentIDOrSlugSchema,
          filter: Schema.optionalKey(FilterOverTeamsSchema),
          search: Schema.optionalKey(SearchOverTeamsSchema),
          sort: Schema.optionalKey(SortOverTeamsSchema),
          range: Schema.optionalKey(RangeOverTeamsSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
