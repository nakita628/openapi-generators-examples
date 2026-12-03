import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterOverLeaguesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverShortVideogameVersionsSchema,
  LeaguesSchema,
  RangeOverLeaguesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverShortVideogameVersionsSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  ShortVideogameVersionsSchema,
  SortOverLeaguesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverShortVideogameVersionsSchema,
  VideogameIDOrSlugSchema,
  VideogameSchema,
  VideogamesSchema,
} from '../components'

const t = initTRPC.create()

export const videogamesRouter = t.router({
  getVideogames: t.procedure
    .input(
      v.object({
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
    .output(VideogamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlug: t.procedure
    .input(v.object({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
    .output(VideogameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugLeagues: t.procedure
    .input(
      v.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        search: v.optional(SearchOverLeaguesSchema),
        sort: v.optional(SortOverLeaguesSchema),
        range: v.optional(RangeOverLeaguesSchema),
        filter: v.optional(FilterOverLeaguesSchema),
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
    .output(LeaguesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugSeries: t.procedure
    .input(
      v.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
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
  getVideogamesVideogameIdOrSlugTournaments: t.procedure
    .input(
      v.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        filter: v.optional(FilterOverShortTournamentsSchema),
        range: v.optional(RangeOverShortTournamentsSchema),
        sort: v.optional(SortOverShortTournamentsSchema),
        search: v.optional(SearchOverShortTournamentsSchema),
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
  getVideogamesVideogameIdOrSlugVersions: t.procedure
    .input(
      v.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        filter: v.optional(FilterOverShortVideogameVersionsSchema),
        range: v.optional(RangeOverShortVideogameVersionsSchema),
        sort: v.optional(SortOverShortVideogameVersionsSchema),
        search: v.optional(SearchOverShortVideogameVersionsSchema),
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
    .output(ShortVideogameVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
