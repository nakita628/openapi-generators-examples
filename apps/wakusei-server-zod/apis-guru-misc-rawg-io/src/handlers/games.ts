import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      search_precise: z.stringbool().exactOptional(),
      search_exact: z.stringbool().exactOptional(),
      parent_platforms: z.string().exactOptional(),
      platforms: z.string().exactOptional(),
      stores: z.string().exactOptional(),
      developers: z.string().exactOptional(),
      publishers: z.string().exactOptional(),
      genres: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      creators: z.string().exactOptional(),
      dates: z.string().exactOptional(),
      updated: z.string().exactOptional(),
      platforms_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      metacritic: z.string().exactOptional(),
      exclude_collection: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      exclude_additions: z.stringbool().exactOptional(),
      exclude_parents: z.stringbool().exactOptional(),
      exclude_game_series: z.stringbool().exactOptional(),
      exclude_stores: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GameSchema),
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
    z.object({
      game_pk: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GameSchema),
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
    z.object({
      game_pk: z.string(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GamePersonListSchema),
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
    z.object({
      game_pk: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GameSchema),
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
    z.object({
      game_pk: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GameSchema),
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
    z.object({
      game_pk: z.string(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ScreenShotSchema),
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
    z.object({
      game_pk: z.string(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GameStoreFullSchema),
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
  .input(z.object({ id: z.string() }))
  .output(GameSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/{id}/achievements',
    tags: ['games'],
    summary: 'Get a list of game achievements.',
  })
  .input(z.object({ id: z.string() }))
  .output(ParentAchievementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdMovies = os
  .route({
    method: 'GET',
    path: '/games/{id}/movies',
    tags: ['games'],
    summary: 'Get a list of game trailers.',
  })
  .input(z.object({ id: z.string() }))
  .output(MovieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdReddit = os
  .route({
    method: 'GET',
    path: '/games/{id}/reddit',
    tags: ['games'],
    summary: "Get a list of most recent posts from the game's subreddit.",
  })
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(YoutubeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
