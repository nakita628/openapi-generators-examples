import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      filter: v.optional(FilterOverPlayersSchema),
      search: v.optional(SearchOverPlayersSchema),
      sort: v.optional(SortOverPlayersSchema),
      range: v.optional(RangeOverPlayersSchema),
      page: v.optional(
        v.union([
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
          v.strictObject({
            number: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            size: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(100),
                ),
                '50',
              ),
              v.metadata({ default: 50 }),
            ),
          }),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
  .input(v.object({ player_id_or_slug: PlayerIDOrSlugSchema }))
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
    v.object({
      player_id_or_slug: PlayerIDOrSlugSchema,
      filter: v.optional(FilterOverMatchesSchema),
      search: v.optional(SearchOverMatchesSchema),
      sort: v.optional(SortOverMatchesSchema),
      range: v.optional(RangeOverMatchesSchema),
      page: v.optional(
        v.union([
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
          v.strictObject({
            number: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            size: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(100),
                ),
                '50',
              ),
              v.metadata({ default: 50 }),
            ),
          }),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(MatchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
