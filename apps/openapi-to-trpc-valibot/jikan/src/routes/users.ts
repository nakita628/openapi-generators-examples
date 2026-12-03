import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          gender: UsersSearchQueryGenderSchema,
          location: v.string(),
          maxAge: v.pipe(v.number(), v.integer()),
          minAge: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(UsersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserbyidId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: UserByIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFull: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserProfileFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserProfileSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameStatistics: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFavorites: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserFavoritesSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameUserupdates: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAbout: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserAboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameHistory: t.procedure
    .input(v.object({ username: v.string(), type: v.optional(v.picklist(['anime', 'manga'])) }))
    .output(UserHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFriends: t.procedure
    .input(v.object({ username: v.string(), page: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(UserFriendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAnimelist: t.procedure
    .input(v.object({ username: v.string(), status: v.optional(UserAnimeListStatusFilterSchema) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameMangalist: t.procedure
    .input(v.object({ username: v.string(), status: v.optional(UserMangaListStatusFilterSchema) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameReviews: t.procedure
    .input(v.object({ username: v.string(), page: v.optional(v.pipe(v.number(), v.integer())) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameRecommendations: t.procedure
    .input(v.object({ username: v.string(), page: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameClubs: t.procedure
    .input(v.object({ username: v.string(), page: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(UserClubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameExternal: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
