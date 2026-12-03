import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersHiddenSection: t.procedure
    .input(
      z.object({
        section: z.enum([
          'calendar',
          'progress_watched',
          'progress_watched_reset',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
        type: z.enum(['movie', 'show', 'season', 'user']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSection: t.procedure
    .input(
      z.object({
        section: z.enum(['calendar', 'progress_watched', 'progress_collected', 'recommendations']),
        movies: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              }),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        seasons: z
          .array(z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }))
          .exactOptional(),
        shows: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              }),
              seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
              title: z.string(),
              year: z.number(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSectionRemove: t.procedure
    .input(
      z.object({
        section: z.enum([
          'calendar',
          'progress_watched',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
        movies: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              }),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        seasons: z
          .array(z.object({ ids: z.object({ trakt: z.number().exactOptional() }).exactOptional() }))
          .exactOptional(),
        shows: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
                tvdb: z.number().exactOptional(),
              }),
              seasons: z.array(z.object({ number: z.number().exactOptional() })).exactOptional(),
              title: z.string(),
              year: z.number(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersRequests: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersRequestsFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersRequestsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersRequestsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersSavedFiltersSection: t.procedure
    .input(z.object({ section: z.enum(['movies', 'shows', 'calendars', 'search']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdCollectionType: t.procedure
    .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCommentsCommentTypeType: t.procedure
    .input(
      z.object({
        id: z.string(),
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.enum(['true', 'false', 'only']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdFollow: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdFollow: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowers: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowing: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFriends: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdHistoryTypeItemId: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        item_id: z.int(),
        start_at: z.string().exactOptional(),
        end_at: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLikesType: t.procedure
    .input(z.object({ id: z.string(), type: z.enum(['comments', 'lists']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLists: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdLists: t.procedure
    .input(
      z.object({
        id: z.string(),
        allow_comments: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        display_numbers: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_how: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsCollaborations: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdListsReorder: t.procedure
    .input(z.object({ id: z.string(), rank: z.array(z.number()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListId: t.procedure
    .input(z.object({ id: z.string(), list_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdListsListId: t.procedure
    .input(
      z.object({
        id: z.string(),
        list_id: z.string(),
        display_numbers: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_how: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListId: t.procedure
    .input(z.object({ id: z.string(), list_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdCommentsSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        list_id: z.string(),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        list_id: z.string(),
        episodes: z
          .array(
            z.object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        movies: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                trakt: z.number().exactOptional(),
              }),
              notes: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        people: z
          .array(
            z.object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        seasons: z
          .array(
            z.object({
              ids: z
                .object({
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        shows: z
          .array(
            z.object({
              ids: z.object({ trakt: z.number().exactOptional() }),
              notes: z.string().exactOptional(),
              seasons: z.array(
                z.object({
                  episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                  number: z.number(),
                }),
              ),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsRemove: t.procedure
    .input(
      z.object({
        id: z.string(),
        list_id: z.string(),
        episodes: z
          .array(
            z.object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        movies: z
          .array(
            z.object({
              ids: z.object({
                imdb: z.string().exactOptional(),
                trakt: z.number().exactOptional(),
              }),
            }),
          )
          .exactOptional(),
        people: z
          .array(
            z.object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        seasons: z
          .array(
            z.object({
              ids: z
                .object({
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        shows: z
          .array(
            z.object({
              ids: z.object({ trakt: z.number().exactOptional() }),
              seasons: z.array(
                z.object({
                  episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                  number: z.number(),
                }),
              ),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsReorder: t.procedure
    .input(
      z.object({ id: z.string(), list_id: z.string(), rank: z.array(z.number()).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdItemsType: t.procedure
    .input(
      z.object({
        id: z.string(),
        list_id: z.string(),
        type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdLike: t.procedure
    .input(z.object({ id: z.string(), list_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListIdLike: t.procedure
    .input(z.object({ id: z.string(), list_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdLikes: t.procedure
    .input(z.object({ id: z.string(), list_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRatingsTypeRating: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes', 'all']),
        rating: z.union([
          z.literal('1'),
          z.literal('2'),
          z.literal('3'),
          z.literal('4'),
          z.literal('5'),
          z.literal('6'),
          z.literal('7'),
          z.literal('8'),
          z.literal('9'),
          z.literal('10'),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRecommendationsTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStats: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchedType: t.procedure
    .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatching: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchlistTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
