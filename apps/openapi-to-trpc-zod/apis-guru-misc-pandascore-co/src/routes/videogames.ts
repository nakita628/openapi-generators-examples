import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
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
    .output(VideogamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlug: t.procedure
    .input(z.object({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
    .output(VideogameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugLeagues: t.procedure
    .input(
      z.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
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
  getVideogamesVideogameIdOrSlugSeries: t.procedure
    .input(
      z.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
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
  getVideogamesVideogameIdOrSlugTournaments: t.procedure
    .input(
      z.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        filter: FilterOverShortTournamentsSchema.exactOptional(),
        range: RangeOverShortTournamentsSchema.exactOptional(),
        sort: SortOverShortTournamentsSchema.exactOptional(),
        search: SearchOverShortTournamentsSchema.exactOptional(),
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
  getVideogamesVideogameIdOrSlugVersions: t.procedure
    .input(
      z.object({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        filter: FilterOverShortVideogameVersionsSchema.exactOptional(),
        range: RangeOverShortVideogameVersionsSchema.exactOptional(),
        sort: SortOverShortVideogameVersionsSchema.exactOptional(),
        search: SearchOverShortVideogameVersionsSchema.exactOptional(),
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
    .output(ShortVideogameVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
