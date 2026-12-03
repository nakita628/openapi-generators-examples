import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'search_precise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parent_platforms?': type('string'),
      'platforms?': type('string'),
      'stores?': type('string'),
      'developers?': type('string'),
      'publishers?': type('string'),
      'genres?': type('string'),
      'tags?': type('string'),
      'creators?': type('string'),
      'dates?': type('string'),
      'updated?': type('string'),
      'platforms_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metacritic?': type('string'),
      'exclude_collection?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exclude_additions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_game_series?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_stores?': type('string'),
      'ordering?': type('string'),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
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
    type({
      game_pk: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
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
    type({
      game_pk: type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GamePersonListSchema).array(),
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
    type({
      game_pk: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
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
    type({
      game_pk: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameSchema).array(),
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
    type({
      game_pk: type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ScreenShotSchema).array(),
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
    type({
      game_pk: type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GameStoreFullSchema).array(),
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
  .input(type({ id: type('string') }))
  .output(GameSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/{id}/achievements',
    tags: ['games'],
    summary: 'Get a list of game achievements.',
  })
  .input(type({ id: type('string') }))
  .output(ParentAchievementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdMovies = os
  .route({
    method: 'GET',
    path: '/games/{id}/movies',
    tags: ['games'],
    summary: 'Get a list of game trailers.',
  })
  .input(type({ id: type('string') }))
  .output(MovieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesIdReddit = os
  .route({
    method: 'GET',
    path: '/games/{id}/reddit',
    tags: ['games'],
    summary: "Get a list of most recent posts from the game's subreddit.",
  })
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(YoutubeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
