import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  MatchesSchema,
  PlayerIDOrSlugSchema,
  PlayerSchema,
  PlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
} from '../components'

export const getPlayers = os
  .route({
    method: 'GET',
    path: '/players',
    tags: ['Players'],
    summary: 'List players',
    description: 'List players',
    successDescription: 'A list of players',
  })
  .input(
    z.object({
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

export const getPlayersPlayerIdOrSlug = os
  .route({
    method: 'GET',
    path: '/players/{player_id_or_slug}',
    tags: ['Players'],
    summary: 'Get a player',
    description: 'Get a single player by ID or by slug',
    successDescription: 'A player',
  })
  .input(z.object({ player_id_or_slug: PlayerIDOrSlugSchema }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayersPlayerIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/players/{player_id_or_slug}/matches',
    tags: ['Players'],
    summary: 'Get matches for a player',
    description:
      'List matches for the given player. Only matches with detailed stats. Available with the plan _Historical data_.',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    z.object({
      player_id_or_slug: PlayerIDOrSlugSchema,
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
