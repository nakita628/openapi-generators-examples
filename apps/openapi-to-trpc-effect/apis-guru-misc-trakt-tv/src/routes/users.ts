import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersHiddenSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section: Schema.Literals([
            'calendar',
            'progress_watched',
            'progress_watched_reset',
            'progress_collected',
            'recommendations',
            'comments',
          ]),
          type: Schema.optionalKey(Schema.Literals(['movie', 'show', 'season', 'user'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section: Schema.Literals([
            'calendar',
            'progress_watched',
            'progress_collected',
            'recommendations',
          ]),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.optionalKey(Schema.Number) })),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSectionRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section: Schema.Literals([
            'calendar',
            'progress_watched',
            'progress_collected',
            'recommendations',
            'comments',
          ]),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.optionalKey(
                  Schema.Array(Schema.Struct({ number: Schema.optionalKey(Schema.Number) })),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }),
      ),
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
  postUsersRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSavedFiltersSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ section: Schema.Literals(['movies', 'shows', 'calendars', 'search']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCollectionType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.Literals(['movies', 'shows']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCommentsCommentTypeType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          comment_type: Schema.Literals(['all', 'reviews', 'shouts']),
          type: Schema.Literals(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
          include_replies: Schema.optionalKey(Schema.Literals(['true', 'false', 'only'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdFollow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdFollow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdFollowers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdFollowing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdFriends: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdHistoryTypeItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          item_id: Schema.Number.check(Schema.isInt()),
          start_at: Schema.optionalKey(Schema.String),
          end_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLikesType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.Literals(['comments', 'lists']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          allow_comments: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          display_numbers: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_how: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsCollaborations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, rank: Schema.optionalKey(Schema.Array(Schema.Number)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          display_numbers: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_how: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdCommentsSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          sort: Schema.Literals(['newest', 'oldest', 'likes', 'replies']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          people: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    slug: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                  }),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
                notes: Schema.optionalKey(Schema.String),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          episodes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              }),
            ),
          ),
          people: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    slug: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                  }),
                ),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          seasons: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
              }),
            ),
          ),
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({ trakt: Schema.optionalKey(Schema.Number) }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          rank: Schema.optionalKey(Schema.Array(Schema.Number)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdItemsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          list_id: Schema.String,
          type: Schema.Literals(['movie', 'show', 'season', 'episode', 'person']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListIdLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdLikes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, list_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRatingsTypeRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes', 'all']),
          rating: Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRecommendationsTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['movies', 'shows']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatchedType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.Literals(['movies', 'shows']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatching: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatchlistTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
