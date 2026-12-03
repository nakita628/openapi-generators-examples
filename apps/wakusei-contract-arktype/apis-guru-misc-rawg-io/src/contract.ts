import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DeveloperSchema,
  DeveloperSingleSchema,
  GamePersonListSchema,
  GameSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  GenreSchema,
  GenreSingleSchema,
  MovieSchema,
  ParentAchievementSchema,
  PersonSchema,
  PersonSingleSchema,
  PlatformParentSingleSchema,
  PlatformSchema,
  PlatformSingleSchema,
  PositionSchema,
  PublisherSchema,
  PublisherSingleSchema,
  RedditSchema,
  ScreenShotSchema,
  StoreSchema,
  StoreSingleSchema,
  TagSchema,
  TagSingleSchema,
  TwitchSchema,
  YoutubeSchema,
} from './components'

export const contract = {
  getCreatorRoles: oc
    .route({
      method: 'GET',
      path: '/creator-roles',
      tags: ['creator-roles'],
      summary: 'Get a list of creator positions (jobs).',
    })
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
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PositionSchema).array(),
      }),
    ),
  getCreators: oc
    .route({
      method: 'GET',
      path: '/creators',
      tags: ['creators'],
      summary: 'Get a list of game creators.',
    })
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
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PersonSchema).array(),
      }),
    ),
  getCreatorsId: oc
    .route({
      method: 'GET',
      path: '/creators/{id}',
      tags: ['creators'],
      summary: 'Get details of the creator.',
    })
    .input(type({ id: type('string') }))
    .output(PersonSingleSchema),
  getDevelopers: oc
    .route({
      method: 'GET',
      path: '/developers',
      tags: ['developers'],
      summary: 'Get a list of game developers.',
    })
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
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeveloperSchema).array(),
      }),
    ),
  getDevelopersId: oc
    .route({
      method: 'GET',
      path: '/developers/{id}',
      tags: ['developers'],
      summary: 'Get details of the developer.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeveloperSingleSchema),
  getGames: oc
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
        'exclude_game_series?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    ),
  getGamesGamePkAdditions: oc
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
    ),
  getGamesGamePkDevelopmentTeam: oc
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
    ),
  getGamesGamePkGameSeries: oc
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
    ),
  getGamesGamePkParentGames: oc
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
    ),
  getGamesGamePkScreenshots: oc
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
    ),
  getGamesGamePkStores: oc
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
    ),
  getGamesId: oc
    .route({
      method: 'GET',
      path: '/games/{id}',
      tags: ['games'],
      summary: 'Get details of the game.',
    })
    .input(type({ id: type('string') }))
    .output(GameSingleSchema),
  getGamesIdAchievements: oc
    .route({
      method: 'GET',
      path: '/games/{id}/achievements',
      tags: ['games'],
      summary: 'Get a list of game achievements.',
    })
    .input(type({ id: type('string') }))
    .output(ParentAchievementSchema),
  getGamesIdMovies: oc
    .route({
      method: 'GET',
      path: '/games/{id}/movies',
      tags: ['games'],
      summary: 'Get a list of game trailers.',
    })
    .input(type({ id: type('string') }))
    .output(MovieSchema),
  getGamesIdReddit: oc
    .route({
      method: 'GET',
      path: '/games/{id}/reddit',
      tags: ['games'],
      summary: "Get a list of most recent posts from the game's subreddit.",
    })
    .input(type({ id: type('string') }))
    .output(RedditSchema),
  getGamesIdSuggested: oc
    .route({
      method: 'GET',
      path: '/games/{id}/suggested',
      tags: ['games'],
      summary:
        'Get a list of visually similar games, available only for business and enterprise API users.',
    })
    .input(type({ id: type('string') }))
    .output(GameSingleSchema),
  getGamesIdTwitch: oc
    .route({
      method: 'GET',
      path: '/games/{id}/twitch',
      tags: ['games'],
      summary:
        'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
    })
    .input(type({ id: type('string') }))
    .output(TwitchSchema),
  getGamesIdYoutube: oc
    .route({
      method: 'GET',
      path: '/games/{id}/youtube',
      tags: ['games'],
      summary:
        'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
    })
    .input(type({ id: type('string') }))
    .output(YoutubeSchema),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/genres',
      tags: ['genres'],
      summary: 'Get a list of video game genres.',
    })
    .input(
      type({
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
        results: type(GenreSchema).array(),
      }),
    ),
  getGenresId: oc
    .route({
      method: 'GET',
      path: '/genres/{id}',
      tags: ['genres'],
      summary: 'Get details of the genre.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GenreSingleSchema),
  getPlatforms: oc
    .route({
      method: 'GET',
      path: '/platforms',
      tags: ['platforms'],
      summary: 'Get a list of video game platforms.',
    })
    .input(
      type({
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
        results: type(PlatformSchema).array(),
      }),
    ),
  getPlatformsListsParents: oc
    .route({
      method: 'GET',
      path: '/platforms/lists/parents',
      tags: ['platforms'],
      summary: 'Get a list of parent platforms.',
      description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
    })
    .input(
      type({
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
        results: type(PlatformParentSingleSchema).array(),
      }),
    ),
  getPlatformsId: oc
    .route({
      method: 'GET',
      path: '/platforms/{id}',
      tags: ['platforms'],
      summary: 'Get details of the platform.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PlatformSingleSchema),
  getPublishers: oc
    .route({
      method: 'GET',
      path: '/publishers',
      tags: ['publishers'],
      summary: 'Get a list of video game publishers.',
    })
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
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PublisherSchema).array(),
      }),
    ),
  getPublishersId: oc
    .route({
      method: 'GET',
      path: '/publishers/{id}',
      tags: ['publishers'],
      summary: 'Get details of the publisher.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PublisherSingleSchema),
  getStores: oc
    .route({
      method: 'GET',
      path: '/stores',
      tags: ['stores'],
      summary: 'Get a list of video game storefronts.',
    })
    .input(
      type({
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
        results: type(StoreSchema).array(),
      }),
    ),
  getStoresId: oc
    .route({
      method: 'GET',
      path: '/stores/{id}',
      tags: ['stores'],
      summary: 'Get details of the store.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StoreSingleSchema),
  getTags: oc
    .route({ method: 'GET', path: '/tags', tags: ['tags'], summary: 'Get a list of tags.' })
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
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TagSchema).array(),
      }),
    ),
  getTagsId: oc
    .route({
      method: 'GET',
      path: '/tags/{id}',
      tags: ['tags'],
      summary: 'Get details of the tag.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TagSingleSchema),
}
