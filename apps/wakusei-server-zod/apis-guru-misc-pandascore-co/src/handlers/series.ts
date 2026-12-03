import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['Series'],
    summary: 'List series',
    description: 'List series',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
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

export const getSeriesPast = os
  .route({
    method: 'GET',
    path: '/series/past',
    tags: ['Series'],
    summary: 'Get past series',
    description: 'List past series',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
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

export const getSeriesRunning = os
  .route({
    method: 'GET',
    path: '/series/running',
    tags: ['Series'],
    summary: 'Get running series',
    description: 'List currently running series',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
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

export const getSeriesUpcoming = os
  .route({
    method: 'GET',
    path: '/series/upcoming',
    tags: ['Series'],
    summary: 'Get upcoming series',
    description: 'List upcoming series',
    successDescription: 'A list of series',
  })
  .input(
    z.object({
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

export const getSeriesSerieIdOrSlug = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}',
    tags: ['Series'],
    summary: 'Get a serie',
    description: 'Get a single serie by ID or by slug',
    successDescription: 'A serie',
  })
  .input(z.object({ serie_id_or_slug: SerieIDOrSlugSchema }))
  .output(SerieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/matches',
    tags: ['Series'],
    summary: 'Get matches for a serie',
    description: 'List matches of the given serie',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      serie_id_or_slug: SerieIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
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
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugMatchesPast = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/matches/past',
    tags: ['Series'],
    summary: 'Get past matches for serie',
    description: 'List past matches for the given serie',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      serie_id_or_slug: SerieIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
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
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugMatchesRunning = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/matches/running',
    tags: ['Series'],
    summary: 'Get running matches for serie',
    description: 'List currently running matches for the given serie',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      serie_id_or_slug: SerieIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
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
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugMatchesUpcoming = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/matches/upcoming',
    tags: ['Series'],
    summary: 'Get upcoming matches for serie',
    description: 'List upcoming matches for the given serie',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      serie_id_or_slug: SerieIDOrSlugSchema,
      filter: FilterOverMatchesSchema.exactOptional(),
      search: SearchOverMatchesSchema.exactOptional(),
      sort: SortOverMatchesSchema.exactOptional(),
      range: RangeOverMatchesSchema.exactOptional(),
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
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugPlayers = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/players',
    tags: ['Series'],
    summary: 'Get players for a serie',
    description: 'List players for the given serie',
    successDescription: 'A list of players',
  })
  .input(
    z.object({
      serie_id_or_slug: z.string(),
      filter: FilterOverPlayersSchema.exactOptional(),
      search: SearchOverPlayersSchema.exactOptional(),
      sort: SortOverPlayersSchema.exactOptional(),
      range: RangeOverPlayersSchema.exactOptional(),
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
  .output(PlayersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerieIdOrSlugTournaments = os
  .route({
    method: 'GET',
    path: '/series/{serie_id_or_slug}/tournaments',
    tags: ['Series'],
    summary: 'Get tournaments for a serie',
    description: 'List tournaments of the given serie',
    successDescription: 'A list of tournaments',
  })
  .input(
    z.object({
      serie_id_or_slug: SerieIDOrSlugSchema,
      filter: FilterOverShortTournamentsSchema.exactOptional(),
      search: SearchOverShortTournamentsSchema.exactOptional(),
      sort: SortOverShortTournamentsSchema.exactOptional(),
      range: RangeOverShortTournamentsSchema.exactOptional(),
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
