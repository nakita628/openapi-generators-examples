import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        gender: UsersSearchQueryGenderSchema.exactOptional(),
        location: z.string().exactOptional(),
        maxAge: z.int().exactOptional(),
        minAge: z.int().exactOptional(),
      }),
    )
    .output(UsersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserbyidId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: UserByIdSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFull: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserProfileFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserProfileSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameStatistics: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFavorites: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserFavoritesSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameUserupdates: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAbout: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserAboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameHistory: t.procedure
    .input(z.object({ username: z.string(), type: z.enum(['anime', 'manga']).exactOptional() }))
    .output(UserHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFriends: t.procedure
    .input(z.object({ username: z.string(), page: z.int().exactOptional() }))
    .output(UserFriendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAnimelist: t.procedure
    .input(
      z.object({ username: z.string(), status: UserAnimeListStatusFilterSchema.exactOptional() }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameMangalist: t.procedure
    .input(
      z.object({ username: z.string(), status: UserMangaListStatusFilterSchema.exactOptional() }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameReviews: t.procedure
    .input(z.object({ username: z.string(), page: z.int().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameRecommendations: t.procedure
    .input(z.object({ username: z.string(), page: z.int().exactOptional() }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameClubs: t.procedure
    .input(z.object({ username: z.string(), page: z.int().exactOptional() }))
    .output(UserClubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameExternal: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
