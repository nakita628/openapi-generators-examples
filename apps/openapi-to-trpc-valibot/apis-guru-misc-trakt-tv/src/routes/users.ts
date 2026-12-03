import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersHiddenSection: t.procedure
    .input(
      v.object({
        section: v.picklist([
          'calendar',
          'progress_watched',
          'progress_watched_reset',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
        type: v.optional(v.picklist(['movie', 'show', 'season', 'user'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSection: t.procedure
    .input(
      v.object({
        section: v.picklist([
          'calendar',
          'progress_watched',
          'progress_collected',
          'recommendations',
        ]),
        movies: v.optional(
          v.array(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                }),
              ),
              title: v.optional(v.string()),
              year: v.optional(v.number()),
            }),
          ),
        ),
        seasons: v.optional(
          v.array(v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) }))),
        ),
        shows: v.optional(
          v.array(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
              seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
              title: v.string(),
              year: v.number(),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSectionRemove: t.procedure
    .input(
      v.object({
        section: v.picklist([
          'calendar',
          'progress_watched',
          'progress_collected',
          'recommendations',
          'comments',
        ]),
        movies: v.optional(
          v.array(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                }),
              ),
              title: v.optional(v.string()),
              year: v.optional(v.number()),
            }),
          ),
        ),
        seasons: v.optional(
          v.array(v.partial(v.object({ ids: v.partial(v.object({ trakt: v.number() })) }))),
        ),
        shows: v.optional(
          v.array(
            v.object({
              ids: v.partial(
                v.object({
                  imdb: v.string(),
                  slug: v.string(),
                  tmdb: v.number(),
                  trakt: v.number(),
                  tvdb: v.number(),
                }),
              ),
              seasons: v.optional(v.array(v.partial(v.object({ number: v.number() })))),
              title: v.string(),
              year: v.number(),
            }),
          ),
        ),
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
  postUsersRequestsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersRequestsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersSavedFiltersSection: t.procedure
    .input(v.object({ section: v.picklist(['movies', 'shows', 'calendars', 'search']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdCollectionType: t.procedure
    .input(v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCommentsCommentTypeType: t.procedure
    .input(
      v.object({
        id: v.string(),
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: v.optional(v.picklist(['true', 'false', 'only'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdFollow: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdFollow: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowers: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowing: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFriends: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdHistoryTypeItemId: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        item_id: v.pipe(v.number(), v.integer()),
        start_at: v.optional(v.string()),
        end_at: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLikesType: t.procedure
    .input(v.object({ id: v.string(), type: v.picklist(['comments', 'lists']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLists: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdLists: t.procedure
    .input(
      v.object({
        id: v.string(),
        allow_comments: v.optional(v.boolean()),
        description: v.optional(v.string()),
        display_numbers: v.optional(v.boolean()),
        name: v.optional(v.string()),
        privacy: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_how: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsCollaborations: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdListsReorder: t.procedure
    .input(v.object({ id: v.string(), rank: v.optional(v.array(v.number())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListId: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdListsListId: t.procedure
    .input(
      v.object({
        id: v.string(),
        list_id: v.string(),
        display_numbers: v.optional(v.boolean()),
        name: v.optional(v.string()),
        privacy: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_how: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListId: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdCommentsSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        list_id: v.string(),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        list_id: v.string(),
        episodes: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
              }),
            ),
          ),
        ),
        movies: v.optional(
          v.array(
            v.object({
              ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })),
              notes: v.optional(v.string()),
            }),
          ),
        ),
        people: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                name: v.string(),
              }),
            ),
          ),
        ),
        seasons: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
              }),
            ),
          ),
        ),
        shows: v.optional(
          v.array(
            v.object({
              ids: v.partial(v.object({ trakt: v.number() })),
              notes: v.optional(v.string()),
              seasons: v.array(
                v.object({
                  episodes: v.optional(v.array(v.object({ number: v.number() }))),
                  number: v.number(),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsRemove: t.procedure
    .input(
      v.object({
        id: v.string(),
        list_id: v.string(),
        episodes: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                    tvdb: v.number(),
                  }),
                ),
              }),
            ),
          ),
        ),
        movies: v.optional(
          v.array(v.object({ ids: v.partial(v.object({ imdb: v.string(), trakt: v.number() })) })),
        ),
        people: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                name: v.string(),
              }),
            ),
          ),
        ),
        seasons: v.optional(
          v.array(
            v.partial(
              v.object({
                ids: v.partial(v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() })),
              }),
            ),
          ),
        ),
        shows: v.optional(
          v.array(
            v.object({
              ids: v.partial(v.object({ trakt: v.number() })),
              seasons: v.array(
                v.object({
                  episodes: v.optional(v.array(v.object({ number: v.number() }))),
                  number: v.number(),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsReorder: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string(), rank: v.optional(v.array(v.number())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdItemsType: t.procedure
    .input(
      v.object({
        id: v.string(),
        list_id: v.string(),
        type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdLike: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListIdLike: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdLikes: t.procedure
    .input(v.object({ id: v.string(), list_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRatingsTypeRating: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes', 'all']),
        rating: v.union([
          v.literal('1'),
          v.literal('2'),
          v.literal('3'),
          v.literal('4'),
          v.literal('5'),
          v.literal('6'),
          v.literal('7'),
          v.literal('8'),
          v.literal('9'),
          v.literal('10'),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRecommendationsTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStats: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchedType: t.procedure
    .input(v.object({ id: v.string(), type: v.picklist(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatching: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchlistTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
