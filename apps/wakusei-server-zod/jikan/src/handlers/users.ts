import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      gender: UsersSearchQueryGenderSchema.exactOptional(),
      location: z.string().exactOptional(),
      maxAge: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      minAge: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: UserByIdSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFull = os
  .route({
    method: 'GET',
    path: '/users/{username}/full',
    tags: ['users'],
    successDescription: 'Returns complete user resource data',
  })
  .input(z.object({ username: z.string() }))
  .output(z.object({ data: UserProfileFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['users'],
    successDescription: 'Returns user profile',
  })
  .input(z.object({ username: z.string() }))
  .output(z.object({ data: UserProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameStatistics = os
  .route({
    method: 'GET',
    path: '/users/{username}/statistics',
    tags: ['users'],
    successDescription: 'Returns user statistics',
  })
  .input(z.object({ username: z.string() }))
  .output(UserStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFavorites = os
  .route({
    method: 'GET',
    path: '/users/{username}/favorites',
    tags: ['users'],
    successDescription: 'Returns user favorites',
  })
  .input(z.object({ username: z.string() }))
  .output(z.object({ data: UserFavoritesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameUserupdates = os
  .route({
    method: 'GET',
    path: '/users/{username}/userupdates',
    tags: ['users'],
    successDescription: 'Returns user updates',
  })
  .input(z.object({ username: z.string() }))
  .output(UserUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameAbout = os
  .route({
    method: 'GET',
    path: '/users/{username}/about',
    tags: ['users'],
    successDescription: 'Returns user about in raw HTML',
  })
  .input(z.object({ username: z.string() }))
  .output(UserAboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHistory = os
  .route({
    method: 'GET',
    path: '/users/{username}/history',
    tags: ['users'],
    successDescription: 'Returns user history (past 30 days)',
  })
  .input(z.object({ username: z.string(), type: z.enum(['anime', 'manga']).exactOptional() }))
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(
    z.object({ username: z.string(), status: UserAnimeListStatusFilterSchema.exactOptional() }),
  )
  .output(z.any())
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
  .input(
    z.object({ username: z.string(), status: UserMangaListStatusFilterSchema.exactOptional() }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameReviews = os
  .route({
    method: 'GET',
    path: '/users/{username}/reviews',
    tags: ['users'],
    successDescription: 'Returns user reviews',
  })
  .input(
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .intersection(
          z.object({
            data: z
              .array(
                z.union([
                  z.intersection(
                    z.intersection(
                      z.object({ user: UserMetaSchema.exactOptional() }),
                      z.object({ anime: AnimeMetaSchema.exactOptional() }),
                    ),
                    AnimeReviewSchema,
                  ),
                  z.intersection(
                    z.intersection(
                      z.object({ user: UserMetaSchema.exactOptional() }),
                      z.object({ manga: MangaMetaSchema.exactOptional() }),
                    ),
                    MangaReviewSchema,
                  ),
                ]),
              )
              .exactOptional(),
          }),
          PaginationSchema,
        )
        .exactOptional(),
    }),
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ username: z.string() }))
  .output(ExternalLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
