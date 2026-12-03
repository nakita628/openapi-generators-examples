import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': type('string'),
      'gender?': UsersSearchQueryGenderSchema,
      'location?': type('string'),
      'maxAge?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minAge?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': UserByIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFull = os
  .route({
    method: 'GET',
    path: '/users/{username}/full',
    tags: ['users'],
    successDescription: 'Returns complete user resource data',
  })
  .input(type({ username: type('string') }))
  .output(type({ 'data?': UserProfileFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['users'],
    successDescription: 'Returns user profile',
  })
  .input(type({ username: type('string') }))
  .output(type({ 'data?': UserProfileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameStatistics = os
  .route({
    method: 'GET',
    path: '/users/{username}/statistics',
    tags: ['users'],
    successDescription: 'Returns user statistics',
  })
  .input(type({ username: type('string') }))
  .output(UserStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameFavorites = os
  .route({
    method: 'GET',
    path: '/users/{username}/favorites',
    tags: ['users'],
    successDescription: 'Returns user favorites',
  })
  .input(type({ username: type('string') }))
  .output(type({ 'data?': UserFavoritesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameUserupdates = os
  .route({
    method: 'GET',
    path: '/users/{username}/userupdates',
    tags: ['users'],
    successDescription: 'Returns user updates',
  })
  .input(type({ username: type('string') }))
  .output(UserUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameAbout = os
  .route({
    method: 'GET',
    path: '/users/{username}/about',
    tags: ['users'],
    successDescription: 'Returns user about in raw HTML',
  })
  .input(type({ username: type('string') }))
  .output(UserAboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameHistory = os
  .route({
    method: 'GET',
    path: '/users/{username}/history',
    tags: ['users'],
    successDescription: 'Returns user history (past 30 days)',
  })
  .input(type({ username: type('string'), 'type?': type("'anime' | 'manga'") }))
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ username: type('string'), 'status?': UserAnimeListStatusFilterSchema }))
  .output(type('unknown'))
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
  .input(type({ username: type('string'), 'status?': UserMangaListStatusFilterSchema }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsernameReviews = os
  .route({
    method: 'GET',
    path: '/users/{username}/reviews',
    tags: ['users'],
    successDescription: 'Returns user reviews',
  })
  .input(
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'data?': type(
        type({
          'data?': type(
            type(
              type(
                type(type({ 'user?': UserMetaSchema })).and(type({ 'anime?': AnimeMetaSchema })),
              ).and(AnimeReviewSchema),
            ).or(
              type(
                type(type({ 'user?': UserMetaSchema })).and(type({ 'manga?': MangaMetaSchema })),
              ).and(MangaReviewSchema),
            ),
          ).array(),
        }),
      ).and(PaginationSchema),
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ username: type('string') }))
  .output(ExternalLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
