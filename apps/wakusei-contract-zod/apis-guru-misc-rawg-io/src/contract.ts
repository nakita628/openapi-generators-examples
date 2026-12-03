import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PositionSchema),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PersonSchema),
      }),
    ),
  getCreatorsId: oc
    .route({
      method: 'GET',
      path: '/creators/{id}',
      tags: ['creators'],
      summary: 'Get details of the creator.',
    })
    .input(z.object({ id: z.string() }))
    .output(PersonSingleSchema),
  getDevelopers: oc
    .route({
      method: 'GET',
      path: '/developers',
      tags: ['developers'],
      summary: 'Get a list of game developers.',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeveloperSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeveloperSingleSchema),
  getGames: oc
    .route({ method: 'GET', path: '/games', tags: ['games'], summary: 'Get a list of games.' })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metacritic: z.string().exactOptional(),
        exclude_collection: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkAdditions: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkDevelopmentTeam: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkGameSeries: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkParentGames: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkScreenshots: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesGamePkStores: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getGamesId: oc
    .route({
      method: 'GET',
      path: '/games/{id}',
      tags: ['games'],
      summary: 'Get details of the game.',
    })
    .input(z.object({ id: z.string() }))
    .output(GameSingleSchema),
  getGamesIdAchievements: oc
    .route({
      method: 'GET',
      path: '/games/{id}/achievements',
      tags: ['games'],
      summary: 'Get a list of game achievements.',
    })
    .input(z.object({ id: z.string() }))
    .output(ParentAchievementSchema),
  getGamesIdMovies: oc
    .route({
      method: 'GET',
      path: '/games/{id}/movies',
      tags: ['games'],
      summary: 'Get a list of game trailers.',
    })
    .input(z.object({ id: z.string() }))
    .output(MovieSchema),
  getGamesIdReddit: oc
    .route({
      method: 'GET',
      path: '/games/{id}/reddit',
      tags: ['games'],
      summary: "Get a list of most recent posts from the game's subreddit.",
    })
    .input(z.object({ id: z.string() }))
    .output(RedditSchema),
  getGamesIdSuggested: oc
    .route({
      method: 'GET',
      path: '/games/{id}/suggested',
      tags: ['games'],
      summary:
        'Get a list of visually similar games, available only for business and enterprise API users.',
    })
    .input(z.object({ id: z.string() }))
    .output(GameSingleSchema),
  getGamesIdTwitch: oc
    .route({
      method: 'GET',
      path: '/games/{id}/twitch',
      tags: ['games'],
      summary:
        'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
    })
    .input(z.object({ id: z.string() }))
    .output(TwitchSchema),
  getGamesIdYoutube: oc
    .route({
      method: 'GET',
      path: '/games/{id}/youtube',
      tags: ['games'],
      summary:
        'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
    })
    .input(z.object({ id: z.string() }))
    .output(YoutubeSchema),
  getGenres: oc
    .route({
      method: 'GET',
      path: '/genres',
      tags: ['genres'],
      summary: 'Get a list of video game genres.',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(GenreSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PlatformSchema),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PlatformParentSingleSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PublisherSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(StoreSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(StoreSingleSchema),
  getTags: oc
    .route({ method: 'GET', path: '/tags', tags: ['tags'], summary: 'Get a list of tags.' })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(TagSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TagSingleSchema),
}
