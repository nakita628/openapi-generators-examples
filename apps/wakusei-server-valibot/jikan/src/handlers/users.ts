import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  ExternalLinksSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  PaginationSchema,
  RecommendationsSchema,
  UserAboutSchema,
  UserAnimeListStatusFilterSchema,
  UserByIdSchema,
  UserClubsSchema,
  UserFavoritesSchema,
  UserFriendsSchema,
  UserHistorySchema,
  UserMangaListStatusFilterSchema,
  UserMetaSchema,
  UserProfileFullSchema,
  UserProfileSchema,
  UserStatisticsSchema,
  UserUpdatesSchema,
  UsersSearchQueryGenderSchema,
  UsersSearchSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    successDescription: 'Returns search results for users',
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
      gender: v.optional(UsersSearchQueryGenderSchema),
      location: v.optional(v.string()),
      maxAge: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      minAge: v.optional(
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
  .output(UsersSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserbyidId = os
  .route({
    method: 'GET',
    path: '/users/userbyid/{id}',
    tags: ['users'],
    successDescription: 'Returns username by ID search',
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
  .output(v.partial(v.object({ data: UserByIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFull = os
  .route({
    method: 'GET',
    path: '/users/{username}/full',
    tags: ['users'],
    successDescription: 'Returns complete user resource data',
  })
  .input(v.object({ username: v.string() }))
  .output(v.partial(v.object({ data: UserProfileFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['users'],
    successDescription: 'Returns user profile',
  })
  .input(v.object({ username: v.string() }))
  .output(v.partial(v.object({ data: UserProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameStatistics = os
  .route({
    method: 'GET',
    path: '/users/{username}/statistics',
    tags: ['users'],
    successDescription: 'Returns user statistics',
  })
  .input(v.object({ username: v.string() }))
  .output(UserStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFavorites = os
  .route({
    method: 'GET',
    path: '/users/{username}/favorites',
    tags: ['users'],
    successDescription: 'Returns user favorites',
  })
  .input(v.object({ username: v.string() }))
  .output(v.partial(v.object({ data: UserFavoritesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameUserupdates = os
  .route({
    method: 'GET',
    path: '/users/{username}/userupdates',
    tags: ['users'],
    successDescription: 'Returns user updates',
  })
  .input(v.object({ username: v.string() }))
  .output(UserUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameAbout = os
  .route({
    method: 'GET',
    path: '/users/{username}/about',
    tags: ['users'],
    successDescription: 'Returns user about in raw HTML',
  })
  .input(v.object({ username: v.string() }))
  .output(UserAboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHistory = os
  .route({
    method: 'GET',
    path: '/users/{username}/history',
    tags: ['users'],
    successDescription: 'Returns user history (past 30 days)',
  })
  .input(v.object({ username: v.string(), type: v.optional(v.picklist(['anime', 'manga'])) }))
  .output(UserHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFriends = os
  .route({
    method: 'GET',
    path: '/users/{username}/friends',
    tags: ['users'],
    successDescription: 'Returns user friends',
  })
  .input(
    v.object({
      username: v.string(),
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
    }),
  )
  .output(UserFriendsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameAnimelist = os
  .route({
    method: 'GET',
    path: '/users/{username}/animelist',
    tags: ['users'],
    description:
      "User Anime lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
    deprecated: true,
    successDescription: 'Returns user anime list',
  })
  .input(v.object({ username: v.string(), status: v.optional(UserAnimeListStatusFilterSchema) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameMangalist = os
  .route({
    method: 'GET',
    path: '/users/{username}/mangalist',
    tags: ['users'],
    description:
      "User Manga lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
    deprecated: true,
    successDescription: 'Returns user manga list',
  })
  .input(v.object({ username: v.string(), status: v.optional(UserMangaListStatusFilterSchema) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameReviews = os
  .route({
    method: 'GET',
    path: '/users/{username}/reviews',
    tags: ['users'],
    successDescription: 'Returns user reviews',
  })
  .input(
    v.object({
      username: v.string(),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.intersect([
          v.partial(
            v.object({
              data: v.array(
                v.union([
                  v.intersect([
                    v.partial(v.object({ user: UserMetaSchema })),
                    v.partial(v.object({ anime: AnimeMetaSchema })),
                    AnimeReviewSchema,
                  ]),
                  v.intersect([
                    v.partial(v.object({ user: UserMetaSchema })),
                    v.partial(v.object({ manga: MangaMetaSchema })),
                    MangaReviewSchema,
                  ]),
                ]),
              ),
            }),
          ),
          PaginationSchema,
        ]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameRecommendations = os
  .route({
    method: 'GET',
    path: '/users/{username}/recommendations',
    tags: ['users'],
    successDescription: 'Returns Recent Anime Recommendations',
  })
  .input(
    v.object({
      username: v.string(),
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
    }),
  )
  .output(RecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameClubs = os
  .route({
    method: 'GET',
    path: '/users/{username}/clubs',
    tags: ['users'],
    successDescription: 'Returns user clubs',
  })
  .input(
    v.object({
      username: v.string(),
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
    }),
  )
  .output(UserClubsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameExternal = os
  .route({
    method: 'GET',
    path: '/users/{username}/external',
    tags: ['users'],
    successDescription: "Returns user's external links",
  })
  .input(v.object({ username: v.string() }))
  .output(ExternalLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
