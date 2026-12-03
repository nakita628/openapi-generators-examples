import { os } from '@orpc/server'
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

export const getTournaments = os
  .route({
    method: 'GET',
    path: '/tournaments',
    tags: ['Tournaments'],
    summary: 'List tournaments',
    description: 'List tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    v.object({
      filter: v.optional(FilterOverShortTournamentsSchema),
      search: v.optional(SearchOverShortTournamentsSchema),
      sort: v.optional(SortOverShortTournamentsSchema),
      range: v.optional(RangeOverShortTournamentsSchema),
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
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsPast = os
  .route({
    method: 'GET',
    path: '/tournaments/past',
    tags: ['Tournaments'],
    summary: 'Get past tournaments',
    description: 'List past tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    v.object({
      filter: v.optional(FilterOverShortTournamentsSchema),
      search: v.optional(SearchOverShortTournamentsSchema),
      sort: v.optional(SortOverShortTournamentsSchema),
      range: v.optional(RangeOverShortTournamentsSchema),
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
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsRunning = os
  .route({
    method: 'GET',
    path: '/tournaments/running',
    tags: ['Tournaments'],
    summary: 'Get running tournaments',
    description: 'List currently running tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    v.object({
      filter: v.optional(FilterOverShortTournamentsSchema),
      search: v.optional(SearchOverShortTournamentsSchema),
      sort: v.optional(SortOverShortTournamentsSchema),
      range: v.optional(RangeOverShortTournamentsSchema),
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
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsUpcoming = os
  .route({
    method: 'GET',
    path: '/tournaments/upcoming',
    tags: ['Tournaments'],
    summary: 'Get upcoming tournaments',
    description: 'List upcoming tournaments',
    successDescription: 'A list of tournaments',
  })
  .input(
    v.object({
      filter: v.optional(FilterOverShortTournamentsSchema),
      search: v.optional(SearchOverShortTournamentsSchema),
      sort: v.optional(SortOverShortTournamentsSchema),
      range: v.optional(RangeOverShortTournamentsSchema),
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
  .output(ShortTournamentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlug = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}',
    tags: ['Tournaments'],
    summary: 'Get a tournament',
    description: 'Get a single tournament by ID or by slug',
    successDescription: 'A detailed tournament',
  })
  .input(v.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
  .output(TournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugBrackets = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/brackets',
    tags: ['Tournaments'],
    summary: "Get a tournament's brackets",
    description: 'Get the brackets of the given tournament',
    successDescription: 'A tree of games played during a tournament',
  })
  .input(
    v.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      filter: v.optional(FilterOverBracketsSchema),
      range: v.optional(RangeOverBracketsSchema),
      sort: v.optional(SortOverBracketsSchema),
      search: v.optional(SearchOverBracketsSchema),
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
  .output(BracketsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugMatches = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/matches',
    tags: ['Tournaments'],
    summary: 'Get matches for tournament',
    description: 'List matches for the given tournament',
    successDescription: 'A list of matches of any e-sport',
  })
  .input(
    v.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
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

export const getTournamentsTournamentIdOrSlugPlayers = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/players',
    tags: ['Tournaments'],
    summary: 'Get players for a tournament',
    description: 'List players for the given tournament',
    successDescription: 'A list of players',
  })
  .input(
    v.object({
      tournament_id_or_slug: v.string(),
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

export const getTournamentsTournamentIdOrSlugRosters = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/rosters',
    tags: ['Tournaments'],
    summary: 'Get rosters for a tournament',
    description: 'List participants (player or team) for a given tournament.',
    successDescription: 'Tournament rosters (team or player)',
  })
  .input(v.object({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
  .output(TournamentRostersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugStandings = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/standings',
    tags: ['Tournaments'],
    summary: 'Get tournament standings',
    description: 'Get the current standings for a given tournament',
    successDescription: 'Ranking of teams in a tournament',
  })
  .input(
    v.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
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
  .output(StandingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTournamentsTournamentIdOrSlugTeams = os
  .route({
    method: 'GET',
    path: '/tournaments/{tournament_id_or_slug}/teams',
    tags: ['tournaments'],
    summary: 'Get teams for a tournament',
    description: 'List teams for the given tournament',
    successDescription: 'A list of teams',
  })
  .input(
    v.object({
      tournament_id_or_slug: TournamentIDOrSlugSchema,
      filter: v.optional(FilterOverTeamsSchema),
      search: v.optional(SearchOverTeamsSchema),
      sort: v.optional(SortOverTeamsSchema),
      range: v.optional(RangeOverTeamsSchema),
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
  .output(TeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
