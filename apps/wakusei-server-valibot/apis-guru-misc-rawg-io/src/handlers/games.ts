import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GamePersonListSchema,
  GameSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  MovieSchema,
  ParentAchievementSchema,
  RedditSchema,
  ScreenShotSchema,
  TwitchSchema,
  YoutubeSchema,
} from '../components'

export const getGames = os
  .route({ method: 'GET', path: '/games', tags: ['games'], summary: 'Get a list of games.' })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      search_precise: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search_exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent_platforms: v.optional(v.string()),
      platforms: v.optional(v.string()),
      stores: v.optional(v.string()),
      developers: v.optional(v.string()),
      publishers: v.optional(v.string()),
      genres: v.optional(v.string()),
      tags: v.optional(v.string()),
      creators: v.optional(v.string()),
      dates: v.optional(v.string()),
      updated: v.optional(v.string()),
      platforms_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      metacritic: v.optional(v.string()),
      exclude_collection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      exclude_additions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_parents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_game_series: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_stores: v.optional(v.string()),
      ordering: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GameSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkAdditions = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/additions',
    tags: ['games'],
    summary: "Get a list of DLC's for the game, GOTY and other editions, companion apps, etc.",
  })
  .input(
    v.object({
      game_pk: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GameSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkDevelopmentTeam = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/development-team',
    tags: ['games'],
    summary: 'Get a list of individual creators that were part of the development team.',
  })
  .input(
    v.object({
      game_pk: v.string(),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GamePersonListSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkGameSeries = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/game-series',
    tags: ['games'],
    summary: 'Get a list of games that are part of the same series.',
  })
  .input(
    v.object({
      game_pk: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GameSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkParentGames = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/parent-games',
    tags: ['games'],
    summary: "Get a list of parent games for DLC's and editions.",
  })
  .input(
    v.object({
      game_pk: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GameSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkScreenshots = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/screenshots',
    tags: ['games'],
    summary: 'Get screenshots for the game.',
  })
  .input(
    v.object({
      game_pk: v.string(),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ScreenShotSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesGamePkStores = os
  .route({
    method: 'GET',
    path: '/games/{game_pk}/stores',
    tags: ['games'],
    summary: 'Get links to the stores that sell the game.',
  })
  .input(
    v.object({
      game_pk: v.string(),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GameStoreFullSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesId = os
  .route({
    method: 'GET',
    path: '/games/{id}',
    tags: ['games'],
    summary: 'Get details of the game.',
  })
  .input(v.object({ id: v.string() }))
  .output(GameSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/{id}/achievements',
    tags: ['games'],
    summary: 'Get a list of game achievements.',
  })
  .input(v.object({ id: v.string() }))
  .output(ParentAchievementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdMovies = os
  .route({
    method: 'GET',
    path: '/games/{id}/movies',
    tags: ['games'],
    summary: 'Get a list of game trailers.',
  })
  .input(v.object({ id: v.string() }))
  .output(MovieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdReddit = os
  .route({
    method: 'GET',
    path: '/games/{id}/reddit',
    tags: ['games'],
    summary: "Get a list of most recent posts from the game's subreddit.",
  })
  .input(v.object({ id: v.string() }))
  .output(RedditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdSuggested = os
  .route({
    method: 'GET',
    path: '/games/{id}/suggested',
    tags: ['games'],
    summary:
      'Get a list of visually similar games, available only for business and enterprise API users.',
  })
  .input(v.object({ id: v.string() }))
  .output(GameSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdTwitch = os
  .route({
    method: 'GET',
    path: '/games/{id}/twitch',
    tags: ['games'],
    summary:
      'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
  })
  .input(v.object({ id: v.string() }))
  .output(TwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdYoutube = os
  .route({
    method: 'GET',
    path: '/games/{id}/youtube',
    tags: ['games'],
    summary:
      'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
  })
  .input(v.object({ id: v.string() }))
  .output(YoutubeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
