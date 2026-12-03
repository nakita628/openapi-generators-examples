import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  MatchesSchema,
  PlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SerieIDOrSlugSchema,
  SerieSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
} from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverSeriesSchema),
        search: v.optional(SearchOverSeriesSchema),
        sort: v.optional(SortOverSeriesSchema),
        range: v.optional(RangeOverSeriesSchema),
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
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesPast: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverSeriesSchema),
        search: v.optional(SearchOverSeriesSchema),
        sort: v.optional(SortOverSeriesSchema),
        range: v.optional(RangeOverSeriesSchema),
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
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesRunning: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverSeriesSchema),
        search: v.optional(SearchOverSeriesSchema),
        sort: v.optional(SortOverSeriesSchema),
        range: v.optional(RangeOverSeriesSchema),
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
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesUpcoming: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverSeriesSchema),
        search: v.optional(SearchOverSeriesSchema),
        sort: v.optional(SortOverSeriesSchema),
        range: v.optional(RangeOverSeriesSchema),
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
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerieIdOrSlug: t.procedure
    .input(v.object({ serie_id_or_slug: SerieIDOrSlugSchema }))
    .output(SerieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerieIdOrSlugMatches: t.procedure
    .input(
      v.object({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesPast: t.procedure
    .input(
      v.object({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesRunning: t.procedure
    .input(
      v.object({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesUpcoming: t.procedure
    .input(
      v.object({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugPlayers: t.procedure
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
        serie_id_or_slug: v.string(),
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerieIdOrSlugTournaments: t.procedure
    .input(
      v.object({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
})
