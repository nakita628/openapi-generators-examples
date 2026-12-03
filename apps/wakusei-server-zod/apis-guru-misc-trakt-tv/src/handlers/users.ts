import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsersHiddenSection = os
  .route({
    method: 'GET',
    path: '/users/hidden/{section}',
    tags: ['Users'],
    summary: 'Get hidden items',
    description:
      '#### &#128274; OAuth Required &#128196; Pagination &#10024; Extended Info\n\nGet hidden items for a section. This will return an array of standard media objects. You can optionally limit the `type` of results to return.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersHiddenSection = os
  .route({
    method: 'POST',
    path: '/users/hidden/{section}',
    tags: ['Users'],
    summary: 'Add hidden items',
    description:
      "#### &#128274; OAuth Required\n\nHide items for a specific section. Here's what type of items can hidden for each section.\n\n#### Hideable Media Objects\n\n| Section | Objects |\n|---|---|---|\n| `calendar` | `movie`, `show` |\n| `progress_watched` | `show`, `season` |\n| `progress_collected` | `show`, `season` |\n| `recommendations` | `movie`, `show` |\n| `comments` | `user` |\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `users` | array | Array of `user` objects. |",
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersHiddenSectionRemove = os
  .route({
    method: 'POST',
    path: '/users/hidden/{section}/remove',
    tags: ['Users'],
    summary: 'Remove hidden items',
    description:
      "#### &#128274; OAuth Required\n\nUnhide items for a specific section. Here's what type of items can unhidden for each section.\n\n#### Unhideable Media Objects\n\n| Section | Objects |\n|---|---|---|\n| `calendar` | `movie`, `show` |\n| `progress_watched` | `show`, `season` |\n| `progress_collected` | `show`, `season` |\n| `recommendations` | `movie`, `show` |\n| `comments` | `user` |\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `users` | array | Array of `user` objects. |",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersRequests = os
  .route({
    method: 'GET',
    path: '/users/requests',
    tags: ['Users'],
    summary: 'Get follow requests',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending follow requests so they can either approve or deny them.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersRequestsFollowing = os
  .route({
    method: 'GET',
    path: '/users/requests/following',
    tags: ['Users'],
    summary: 'Get pending following requests',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending following requests that they're waiting for the other user's to approve.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersRequestsId = os
  .route({
    method: 'POST',
    path: '/users/requests/{id}',
    tags: ['Users'],
    summary: 'Approve follow request',
    description:
      '#### &#128274; OAuth Required\n\nApprove a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersRequestsId = os
  .route({
    method: 'DELETE',
    path: '/users/requests/{id}',
    tags: ['Users'],
    summary: 'Deny follow request',
    description:
      '#### &#128274; OAuth Required\n\nDeny a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSavedFiltersSection = os
  .route({
    method: 'GET',
    path: '/users/saved_filters/{section}',
    tags: ['Users'],
    summary: 'Get saved filters',
    description:
      '#### &#128274; OAuth Required &#128196; Pagination 🔥 VIP Only\n\nGet all saved filters a user has created. The `path` and `query` can be used to construct an API path to retrieve the saved data. Think of this like a dynamically updated list.',
  })
  .input(z.object({ section: z.enum(['movies', 'shows', 'calendars', 'search']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSettings = os
  .route({
    method: 'GET',
    path: '/users/settings',
    tags: ['Users'],
    summary: 'Retrieve settings',
    description:
      "#### &#128274; OAuth Required\n\nGet the user's settings so you can align your app's experience with what they're used to on the trakt website. A globally unique `uuid` is also returned, which can be used to identify the user locally in your app if needed. However, the `uuid` can't be used to retrieve data from the Trakt API.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Get user profile',
    description:
      "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet a user's profile information. If the user is private, info will only be returned if you send OAuth and are either that user or an approved follower. Adding `?extended=vip` will return some additional VIP related fields so you can display the user's Trakt VIP status and year count.",
    successDescription: '```\n/users/sean?extended=vip\n```',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdCollectionType = os
  .route({
    method: 'GET',
    path: '/users/{id}/collection/{type}',
    tags: ['Users'],
    summary: 'Get collection',
    description:
      "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
    successDescription: '```\n/users/sean/collection/shows?extended=metadata\n```',
  })
  .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdCommentsCommentTypeType = os
  .route({
    method: 'GET',
    path: '/users/{id}/comments/{comment_type}/{type}',
    tags: ['Users'],
    summary: 'Get comments',
    description:
      '#### &#128275; OAuth Optional &#128196; Pagination &#10024; Extended Info\n\nReturns the most recently written comments for the user. You can optionally filter by the `comment_type` and media `type` to limit what gets returned.\n\nBy default, only top level comments are returned. Set `?include_replies=true` to return replies in addition to top level comments. Set `?include_replies=only` to return only replies and no top level comments.',
    successDescription: '```\n/users/sean/comments\n```',
  })
  .input(
    z.object({
      id: z.string(),
      comment_type: z.enum(['all', 'reviews', 'shouts']),
      type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      include_replies: z.enum(['true', 'false', 'only']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdFollow = os
  .route({
    method: 'POST',
    path: '/users/{id}/follow',
    tags: ['Users'],
    summary: 'Follow this user',
    description:
      '#### &#128274; OAuth Required\n\nIf the user has a private profile, the follow request will require approval (`approved_at` will be null). If a user is public, they will be followed immediately (`approved_at` will have a date).\n\n**Note:** If this user is already being followed, a `409` HTTP status code will returned.',
    successStatus: 201,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdFollow = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/follow',
    tags: ['Users'],
    summary: 'Unfollow this user',
    description: '#### &#128274; OAuth Required\n\nUnfollow someone you already follow.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdFollowers = os
  .route({
    method: 'GET',
    path: '/users/{id}/followers',
    tags: ['Users'],
    summary: 'Get followers',
    description:
      '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all followers including when the relationship began.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdFollowing = os
  .route({
    method: 'GET',
    path: '/users/{id}/following',
    tags: ['Users'],
    summary: 'Get following',
    description:
      "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all user's they follow including when the relationship began.",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdFriends = os
  .route({
    method: 'GET',
    path: '/users/{id}/friends',
    tags: ['Users'],
    summary: 'Get friends',
    description:
      '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all friends for a user including when the relationship began. Friendship is a 2 way relationship where each user follows the other.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdHistoryTypeItemId = os
  .route({
    method: 'GET',
    path: '/users/{id}/history/{type}/{item_id}',
    tags: ['Users'],
    summary: 'Get watched history',
    description:
      '#### &#128275; OAuth Optional &#128196; Pagination &#10024; Extended Info\n\nReturns movies and episodes that a user has watched, sorted by most recent. You can optionally limit the `type` to `movies` or `episodes`. The `id` _(64-bit integer)_ in each history item uniquely identifies the event and can be used to remove individual events by using the [**/sync/history/remove**](#reference/sync/remove-from-history/get-watched-history) method. The `action` will be set to `scrobble`, `checkin`, or `watch`.\n\nSpecify a `type` and trakt `item_id` to limit the history for just that item. If the `item_id` is valid, but there is no history, an empty array will be returned.\n\n| Example URL | Returns watches for... |\n|---|---|\n| `/history/movies/12601` | TRON: Legacy |\n| `/history/shows/1388` | All episodes of Breaking Bad |\n| `/history/seasons/3950` | All episodes of Breaking Bad: Season 1 |\n| `/history/episodes/73482` | Only episode 1 for Breaking Bad: Season 1 |',
    successDescription: '```\n/users/sean/history/episodes\n```',
  })
  .input(
    z.object({
      id: z.string(),
      type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
      item_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_at: z.string().exactOptional(),
      end_at: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdLikesType = os
  .route({
    method: 'GET',
    path: '/users/{id}/likes/{type}',
    tags: ['Users'],
    summary: 'Get likes',
    description:
      '#### &#128274; OAuth Optional &#128196; Pagination\n\nGet items a user likes. This will return an array of standard media objects. You can optionally limit the `type` of results to return.\n\n#### Comment Media Objects\n\nIf you add `?extended=comments` to the URL, it will return media objects for each comment like.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
    successDescription: '```\n/users/sean/likes/lists\n```',
  })
  .input(z.object({ id: z.string(), type: z.enum(['comments', 'lists']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdLists = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists',
    tags: ['Users'],
    summary: "Get a user's personal lists",
    description:
      '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns all personal lists for a user. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items a specific list contains.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdLists = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists',
    tags: ['Users'],
    summary: 'Create personal list',
    description:
      '#### &#128274; OAuth Required 🔥 VIP Enhanced\n\nCreate a new personal list. The `name` is the only required field, but the other info is recommended to ask for.\n\n#### Limits\n\nIf the user\'s list limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `name` <span style="color:red;">*</a> | string |  | Name of the list. |\n| `description` | string |  | Description for this list. |\n| `privacy` | string | `private` | `private`, `friends`, `public` |\n| `display_numbers` | boolean | `false` | Should each item be numbered? |\n| `allow_comments` | boolean | `true` | Are comments allowed? |\n| `sort_by` | string | `rank` | `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, `collected` |\n| `sort_how` | string | `asc` | `asc`, `desc` |',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdListsCollaborations = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists/collaborations',
    tags: ['Users'],
    summary: 'Get all lists a user can collaborate on',
    description:
      '#### &#128275; OAuth Optional\n\nReturns all lists a user can collaborate on. This gives full access to add, remove, and re-order list items. It essentially works just like a list owned by the user, just make sure to use the correct list owner `user` when building the API URLs.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdListsReorder = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists/reorder',
    tags: ['Users'],
    summary: "Reorder a user's lists",
    description:
      '#### &#128274; OAuth Required\n\nReorder all lists by sending the updated `rank` of list ids. Use the [**/users/:id/lists**](#reference/users/lists) method to get all list ids.',
  })
  .input(z.object({ id: z.string(), rank: z.array(z.number()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdListsListId = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists/{list_id}',
    tags: ['Users'],
    summary: 'Get personal list',
    description:
      '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns a single personal list. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items this list contains.',
  })
  .input(z.object({ id: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdListsListId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/lists/{list_id}',
    tags: ['Users'],
    summary: 'Update personal list',
    description:
      "#### &#128274; OAuth Required\n\nUpdate a personal list by sending 1 or more parameters. If you update the list name, the original slug will still be retained so existing references to this list won't break.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|---|\n| `name` | string | Name of the list. |\n| `description` | string | Description for this list. |\n| `privacy` | string | `private`, `friends`, `public` |\n| `display_numbers` | boolean | Should each item be numbered? |\n| `allow_comments` | boolean | Are comments allowed? |\n| `sort_by` | string | `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, `collected` |\n| `sort_how` | string | `asc`, `desc` |",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdListsListId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/lists/{list_id}',
    tags: ['Users'],
    summary: "Delete a user's personal list",
    description:
      '#### &#128274; OAuth Required\n\nRemove a personal list and all items it contains.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdListsListIdCommentsSort = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists/{list_id}/comments/{sort}',
    tags: ['Users'],
    summary: 'Get all list comments',
    description:
      '#### &#128275; OAuth Optional &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
  })
  .input(
    z.object({
      id: z.string(),
      list_id: z.string(),
      sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdListsListIdItems = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists/{list_id}/items',
    tags: ['Users'],
    summary: 'Add items to personal list',
    description:
      "#### &#128274; OAuth Required &#128513; Emojis 🔥 VIP Enhanced\n\nAdd one or more items to a personal list. Items can be movies, shows, seasons, episodes, or people.\n\n#### Notes\n\nEach list item can optionally accept a `notes` *(255 maximum characters)* field with custom text. The user must be a [**Trakt VIP**](https://trakt.tv/vip) to send `notes`.\n\n#### Limits\n\nIf the user's list item limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `people` | array | Array of `person` objects. |",
    successStatus: 201,
  })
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
            ids: z.object({ imdb: z.string().exactOptional(), trakt: z.number().exactOptional() }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdListsListIdItemsRemove = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists/{list_id}/items/remove',
    tags: ['Users'],
    summary: 'Remove items from personal list',
    description:
      '#### &#128274; OAuth Required\n\nRemove one or more items from a personal list.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `people` | array | Array of `person` objects. |',
  })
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
            ids: z.object({ imdb: z.string().exactOptional(), trakt: z.number().exactOptional() }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdListsListIdItemsReorder = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists/{list_id}/items/reorder',
    tags: ['Users'],
    summary: 'Reorder items on a list',
    description:
      '#### &#128274; OAuth Required\n\nReorder all items on a list by sending the updated `rank` of list item ids. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get all list item ids.',
  })
  .input(
    z.object({ id: z.string(), list_id: z.string(), rank: z.array(z.number()).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdListsListIdItemsType = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists/{list_id}/items/{type}',
    tags: ['Users'],
    summary: 'Get items on a personal list',
    description:
      "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
  })
  .input(
    z.object({
      id: z.string(),
      list_id: z.string(),
      type: z.enum(['movie', 'show', 'season', 'episode', 'person']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdListsListIdLike = os
  .route({
    method: 'POST',
    path: '/users/{id}/lists/{list_id}/like',
    tags: ['Users'],
    summary: 'Like a list',
    description:
      '#### &#128274; OAuth Required\n\nVotes help determine popular lists. Only one like is allowed per list per user.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdListsListIdLike = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/lists/{list_id}/like',
    tags: ['Users'],
    summary: 'Remove like on a list',
    description: '#### &#128274; OAuth Required\n\nRemove a like on a list.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdListsListIdLikes = os
  .route({
    method: 'GET',
    path: '/users/{id}/lists/{list_id}/likes',
    tags: ['Users'],
    summary: 'Get all users who liked a list',
    description:
      '#### &#128275; OAuth Optional &#128196; Pagination\n\nReturns all users who liked a list.',
  })
  .input(z.object({ id: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdRatingsTypeRating = os
  .route({
    method: 'GET',
    path: '/users/{id}/ratings/{type}/{rating}',
    tags: ['Users'],
    summary: 'Get ratings',
    description:
      "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info\n\nGet a user's ratings filtered by `type`. You can optionally filter for a specific `rating` between 1 and 10. Send a comma separated string for `rating` if you need multiple ratings.",
    successDescription: '```\n/users/sean/ratings/episodes\n```',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdRecommendationsTypeSort = os
  .route({
    method: 'GET',
    path: '/users/{id}/recommendations/{type}/{sort}',
    tags: ['Users'],
    summary: 'Get personal recommendations',
    description:
      "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns the top 50 items a user personally recommendeds to others. These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation contains a `notes` field explaining why the user recommended the item.",
    successDescription: '```\n/users/justin/recommendations/shows\n```',
  })
  .input(
    z.object({
      id: z.string(),
      type: z.enum(['movies', 'shows']),
      sort: z.enum(['rank', 'added', 'released', 'title']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdStats = os
  .route({
    method: 'GET',
    path: '/users/{id}/stats',
    tags: ['Users'],
    summary: 'Get stats',
    description:
      '#### &#128275; OAuth Optional\n\nReturns stats about the movies, shows, and episodes a user has watched, collected, and rated.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdWatchedType = os
  .route({
    method: 'GET',
    path: '/users/{id}/watched/{type}',
    tags: ['Users'],
    summary: 'Get watched',
    description:
      "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
    successDescription: '```\n/users/sean/watched/shows?extended=noseasons\n```',
  })
  .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdWatching = os
  .route({
    method: 'GET',
    path: '/users/{id}/watching',
    tags: ['Users'],
    summary: 'Get watching',
    description:
      '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns a movie or episode if the user is currently watching something.  If they are not, it returns no data and a `204` HTTP status code.',
    successDescription: 'Currently watching a `movie`.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdWatchlistTypeSort = os
  .route({
    method: 'GET',
    path: '/users/{id}/watchlist/{type}/{sort}',
    tags: ['Users'],
    summary: 'Get watchlist',
    description:
      "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns all items in a user's watchlist filtered by type.\n\n#### Notes\n\nEach watchlist item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nBy default, all list items are sorted by `rank` `asc`. We send `X-Applied-Sort-By` and `X-Applied-Sort-How` headers to indicate how the results are actually being sorted.\n\nWe also send `X-Sort-By` and `X-Sort-How` headers which indicate the user's sort preference. Use these to to custom sort the watchlist _**in your app**_ for more advanced sort abilities we can't do in the API. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, and `votes`. Values for `X-Sort-How` include `asc` and `desc`.\n\n#### Auto Removal\n\nWhen an item is watched, it will be automatically removed from the watchlist. For shows and seasons, watching 1 episode will remove the entire show or season.\n\n_**The watchlist should not be used as a list of what the user is actively watching.**_\n\nUse a combination of the [**/sync/watched**](/reference/sync/get-watched) and [**/shows/:id/progress**](/reference/shows/watched-progress) methods to get what the user is actively watching.",
    successDescription: '```\n/users/sean/watchlist/episodes\n```',
  })
  .input(
    z.object({
      id: z.string(),
      type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
      sort: z.enum(['rank', 'added', 'released', 'title']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
