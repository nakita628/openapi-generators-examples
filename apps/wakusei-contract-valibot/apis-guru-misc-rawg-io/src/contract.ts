import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PositionSchema),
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
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PersonSchema),
      }),
    ),
  getCreatorsId: oc
    .route({
      method: 'GET',
      path: '/creators/{id}',
      tags: ['creators'],
      summary: 'Get details of the creator.',
    })
    .input(v.object({ id: v.string() }))
    .output(PersonSingleSchema),
  getDevelopers: oc
    .route({
      method: 'GET',
      path: '/developers',
      tags: ['developers'],
      summary: 'Get a list of game developers.',
    })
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
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeveloperSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeveloperSingleSchema),
  getGames: oc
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
    ),
  getGamesGamePkAdditions: oc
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
    ),
  getGamesGamePkDevelopmentTeam: oc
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
    ),
  getGamesGamePkGameSeries: oc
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
    ),
  getGamesGamePkParentGames: oc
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
    ),
  getGamesGamePkScreenshots: oc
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
    ),
  getGamesGamePkStores: oc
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
    ),
  getGamesId: oc
    .route({
      method: 'GET',
      path: '/games/{id}',
      tags: ['games'],
      summary: 'Get details of the game.',
    })
    .input(v.object({ id: v.string() }))
    .output(GameSingleSchema),
  getGamesIdAchievements: oc
    .route({
      method: 'GET',
      path: '/games/{id}/achievements',
      tags: ['games'],
      summary: 'Get a list of game achievements.',
    })
    .input(v.object({ id: v.string() }))
    .output(ParentAchievementSchema),
  getGamesIdMovies: oc
    .route({
      method: 'GET',
      path: '/games/{id}/movies',
      tags: ['games'],
      summary: 'Get a list of game trailers.',
    })
    .input(v.object({ id: v.string() }))
    .output(MovieSchema),
  getGamesIdReddit: oc
    .route({
      method: 'GET',
      path: '/games/{id}/reddit',
      tags: ['games'],
      summary: "Get a list of most recent posts from the game's subreddit.",
    })
    .input(v.object({ id: v.string() }))
    .output(RedditSchema),
  getGamesIdSuggested: oc
    .route({
      method: 'GET',
      path: '/games/{id}/suggested',
      tags: ['games'],
      summary:
        'Get a list of visually similar games, available only for business and enterprise API users.',
    })
    .input(v.object({ id: v.string() }))
    .output(GameSingleSchema),
  getGamesIdTwitch: oc
    .route({
      method: 'GET',
      path: '/games/{id}/twitch',
      tags: ['games'],
      summary:
        'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
    })
    .input(v.object({ id: v.string() }))
    .output(TwitchSchema),
  getGamesIdYoutube: oc
    .route({
      method: 'GET',
      path: '/games/{id}/youtube',
      tags: ['games'],
      summary:
        'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
    })
    .input(v.object({ id: v.string() }))
    .output(YoutubeSchema),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/genres',
      tags: ['genres'],
      summary: 'Get a list of video game genres.',
    })
    .input(
      v.object({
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
        results: v.array(GenreSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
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
        results: v.array(PlatformSchema),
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
      v.object({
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
        results: v.array(PlatformParentSingleSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PublisherSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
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
        results: v.array(StoreSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(StoreSingleSchema),
  getTags: oc
    .route({ method: 'GET', path: '/tags', tags: ['tags'], summary: 'Get a list of tags.' })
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
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TagSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TagSingleSchema),
}
