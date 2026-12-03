import { os } from '@orpc/server'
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

export const getVideogames = os
  .route({
    method: 'GET',
    path: '/videogames',
    tags: ['Videogames'],
    summary: 'List videogames',
    description: 'List videogames',
    successDescription: 'A list of videogames',
  })
  .input(
    z.object({
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(VideogamesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlug = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}',
    tags: ['Videogames'],
    summary: 'Get a videogame',
    description: 'Get a single videogame by ID or by slug',
    successDescription: 'A videogame',
  })
  .input(z.object({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
  .output(VideogameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlugLeagues = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/leagues',
    tags: ['Videogames'],
    successDescription: 'A list of leagues',
  })
  .input(
    z.object({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      search: SearchOverLeaguesSchema.exactOptional(),
      sort: SortOverLeaguesSchema.exactOptional(),
      range: RangeOverLeaguesSchema.exactOptional(),
      filter: FilterOverLeaguesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(LeaguesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlugSeries = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/series',
    tags: ['Videogames'],
    summary: 'List series for a videogame',
    description: 'List series for the given videogame',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      filter: FilterOverSeriesSchema.exactOptional(),
      search: SearchOverSeriesSchema.exactOptional(),
      sort: SortOverSeriesSchema.exactOptional(),
      range: RangeOverSeriesSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(SeriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlugTournaments = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/tournaments',
    tags: ['Videogames'],
    summary: 'Get tournaments for a videogame',
    description: 'List tournaments of the given videogame',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      filter: FilterOverShortTournamentsSchema.exactOptional(),
      range: RangeOverShortTournamentsSchema.exactOptional(),
      sort: SortOverShortTournamentsSchema.exactOptional(),
      search: SearchOverShortTournamentsSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideogamesVideogameIdOrSlugVersions = os
  .route({
    method: 'GET',
    path: '/videogames/{videogame_id_or_slug}/versions',
    tags: ['Videogames'],
    summary: 'List videogame versions',
    description: 'List available versions for a given videogame',
    successDescription: "A list of a videogame's versions",
  })
  .input(
    z.object({
      videogame_id_or_slug: VideogameIDOrSlugSchema,
      filter: FilterOverShortVideogameVersionsSchema.exactOptional(),
      range: RangeOverShortVideogameVersionsSchema.exactOptional(),
      sort: SortOverShortVideogameVersionsSchema.exactOptional(),
      search: SearchOverShortVideogameVersionsSchema.exactOptional(),
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ShortVideogameVersionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
