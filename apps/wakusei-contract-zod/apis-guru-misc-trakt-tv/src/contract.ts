import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getCalendarsAllDvdStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/all/dvd/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get DVD releases',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsAllMoviesStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/all/movies/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get movies',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsAllShowsNewStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/all/shows/new/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get new shows',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsAllShowsPremieresStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/all/shows/premieres/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get season premieres',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsAllShowsStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/all/shows/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get shows',
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsMyDvdStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/my/dvd/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get DVD releases',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsMyMoviesStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/my/movies/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get movies',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsMyShowsNewStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/my/shows/new/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get new shows',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsMyShowsPremieresStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/my/shows/premieres/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get season premieres',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCalendarsMyShowsStartDateDays: oc
    .route({
      method: 'GET',
      path: '/calendars/my/shows/{start_date}/{days}',
      tags: ['Calendars'],
      summary: 'Get shows',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
    })
    .input(
      z.object({
        start_date: z.string(),
        days: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCertificationsType: oc
    .route({
      method: 'GET',
      path: '/certifications/{type}',
      tags: ['Certifications'],
      summary: 'Get certifications',
      description: 'Get a list of all certifications, including names, slugs, and descriptions.',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  postCheckin: oc
    .route({
      method: 'POST',
      path: '/checkin',
      tags: ['Checkin'],
      summary: 'Check into an item',
      description:
        '#### &#128274; OAuth Required\n\nCheck into a movie or episode. This should be tied to a user action to manually indicate they are watching something. The item will display as *watching* on the site, then automatically switch to *watched* status once the duration has elapsed. A unique history `id` (64-bit integer) will be returned and can be used to reference this checkin directly.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `sharing`  | object | Control sharing to any connected social networks. (see below &#8595;) |\n| `message`  | string | Message used for sharing. If not sent, it will use the watching string in the user settings. |\n| `venue_id` | string | Foursquare venue ID. |\n| `venue_name` | string | Foursquare venue name. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n\n**Note:** If a checkin is already in progress, a `409` HTTP status code will returned. The response will contain an `expires_at` timestamp which is when the user can check in again.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          message: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          sharing: z
            .object({ tumblr: z.boolean().exactOptional(), twitter: z.boolean().exactOptional() })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              message: 'Guardians of the Galaxy FTW!',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { tumblr: false, twitter: true },
            },
          ],
        }),
    ),
  deleteCheckin: oc.route({
    method: 'DELETE',
    path: '/checkin',
    tags: ['Checkin'],
    summary: 'Delete any active checkins',
    description:
      '#### &#128274; OAuth Required\n\nRemoves any active checkins, no need to provide a specific item.',
    successStatus: 204,
  }),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Comments'],
      summary: 'Post a comment',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new comment to a movie, show, season, episode, or list. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| item <span style="color:red;">*</a> | object | | `movie`, `show`, `season`, `episode`, or `list` object. (see examples &#8594;) |\n| `comment` <span style="color:red;">*</a> | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |\n| `sharing`  | object | | Control sharing to any connected social networks. (see below &#8595;) |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n| `medium` | boolean |',
      successStatus: 201,
    })
    .input(
      z
        .object({
          comment: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          sharing: z
            .object({
              medium: z.boolean().exactOptional(),
              tumblr: z.boolean().exactOptional(),
              twitter: z.boolean().exactOptional(),
            })
            .exactOptional(),
          spoiler: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              comment: "Oh, I wasn't really listening.",
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { medium: true, tumblr: false, twitter: true },
              spoiler: false,
            },
          ],
        }),
    ),
  getCommentsRecentCommentTypeType: oc
    .route({
      method: 'GET',
      path: '/comments/recent/{comment_type}/{type}',
      tags: ['Comments'],
      summary: 'Get recently created comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently written comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
    })
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    ),
  getCommentsTrendingCommentTypeType: oc
    .route({
      method: 'GET',
      path: '/comments/trending/{comment_type}/{type}',
      tags: ['Comments'],
      summary: 'Get trending comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns all comments with the most likes and replies over the last 7 days. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
    })
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    ),
  getCommentsUpdatesCommentTypeType: oc
    .route({
      method: 'GET',
      path: '/comments/updates/{comment_type}/{type}',
      tags: ['Comments'],
      summary: 'Get recently updated comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently updated comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
    })
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    ),
  getCommentsId: oc
    .route({
      method: 'GET',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Get a comment or reply',
      description:
        '####  &#128513; Emojis\n\nReturns a single comment and indicates how many replies it has. Use [**/comments/:id/replies**](/reference/comments/replies/) to get the actual replies.',
    })
    .input(z.object({ id: z.string() })),
  putCommentsId: oc
    .route({
      method: 'PUT',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Update a comment or reply',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nUpdate a single comment. The OAuth user must match the author of the comment in order to update it. If not, a `401` HTTP status is returned.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
    })
    .input(
      z.object({
        id: z.string(),
        comment: z.string().exactOptional(),
        spoiler: z.boolean().exactOptional(),
      }),
    ),
  deleteCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Delete a comment or reply',
      description:
        '#### &#128274; OAuth Required\n\nDelete a single comment. The OAuth user must match the author of the comment in order to delete it. If not, a `401` HTTP status code is returned. The comment must also be less than 2 weeks old or have 0 replies. If not, a `409` HTTP status is returned.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getCommentsIdItem: oc
    .route({
      method: 'GET',
      path: '/comments/{id}/item',
      tags: ['Comments'],
      summary: 'Get the attached media item',
      description:
        '#### &#10024; Extended Info\n\nReturns the media item this comment is attached to. The media type can be `movie`, `show`, `season`, `episode`, or `list` and it also returns the standard media object for that media type.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postCommentsIdLike: oc
    .route({
      method: 'POST',
      path: '/comments/{id}/like',
      tags: ['Comments'],
      summary: 'Like a comment',
      description:
        '#### &#128274; OAuth Required\n\nVotes help determine popular comments. Only one like is allowed per comment per user.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  deleteCommentsIdLike: oc
    .route({
      method: 'DELETE',
      path: '/comments/{id}/like',
      tags: ['Comments'],
      summary: 'Remove like on a comment',
      description: '#### &#128274; OAuth Required\n\nRemove a like on a comment.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getCommentsIdLikes: oc
    .route({
      method: 'GET',
      path: '/comments/{id}/likes',
      tags: ['Comments'],
      summary: 'Get all users who liked a comment',
      description:
        '#### &#128196; Pagination\n\nReturns all users who liked a comment. If you only need the `replies` count, the main `comment` object already has that, so no need to use this method.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getCommentsIdReplies: oc
    .route({
      method: 'GET',
      path: '/comments/{id}/replies',
      tags: ['Comments'],
      summary: 'Get replies for a comment',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all replies for a comment. It is possible these replies could have replies themselves, so in that case you would just call [**/comments/:id/replies**](/reference/comments/replies/) again with the new comment `id`.',
    })
    .input(z.object({ id: z.string() })),
  postCommentsIdReplies: oc
    .route({
      method: 'POST',
      path: '/comments/{id}/replies',
      tags: ['Comments'],
      summary: 'Post a reply for a comment',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new reply to an existing comment. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` <span style="color:red;">*</a> | string |  | Text for the reply. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.string(),
        comment: z.string().exactOptional(),
        spoiler: z.boolean().exactOptional(),
      }),
    ),
  getCountriesType: oc
    .route({
      method: 'GET',
      path: '/countries/{type}',
      tags: ['Countries'],
      summary: 'Get countries',
      description: 'Get a list of all countries, including names and codes.',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  getGenresType: oc
    .route({
      method: 'GET',
      path: '/genres/{type}',
      tags: ['Genres'],
      summary: 'Get genres',
      description: 'Get a list of all genres, including names and slugs.',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  getLanguagesType: oc
    .route({
      method: 'GET',
      path: '/languages/{type}',
      tags: ['Languages'],
      summary: 'Get languages',
      description: 'Get a list of all langauges, including names and codes.',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  getListsPopular: oc.route({
    method: 'GET',
    path: '/lists/popular',
    tags: ['Lists'],
    summary: 'Get popular lists',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns the most popular lists. Popularity is calculated using total number of likes and comments.',
  }),
  getListsTrending: oc.route({
    method: 'GET',
    path: '/lists/trending',
    tags: ['Lists'],
    summary: 'Get trending lists',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists with the most likes and comments over the last 7 days.',
  }),
  getListsId: oc
    .route({
      method: 'GET',
      path: '/lists/{id}',
      tags: ['Lists'],
      summary: 'Get list',
      description:
        '#### &#128513; Emojis\n\nReturns a single list. Use the [**/lists/:id/items**](#reference/lists/list-items) method to get the actual items this list contains.\n\n**Note:** You must use an integer `id`, and only public lists will return data.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getListsIdCommentsSort: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/comments/{sort}',
      tags: ['Lists'],
      summary: 'Get all list comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies']),
      }),
    ),
  getListsIdItemsType: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/items/{type}',
      tags: ['Lists'],
      summary: 'Get items on a list',
      description:
        "#### &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
    })
    .input(
      z.object({ id: z.string(), type: z.enum(['movie', 'show', 'season', 'episode', 'person']) }),
    ),
  getListsIdLikes: oc
    .route({
      method: 'GET',
      path: '/lists/{id}/likes',
      tags: ['Lists'],
      summary: 'Get all users who liked a list',
      description: '#### &#128196; Pagination\n\nReturns all users who liked a list.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesAnticipated: oc.route({
    method: 'GET',
    path: '/movies/anticipated',
    tags: ['Movies'],
    summary: 'Get the most anticipated movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated movies based on the number of lists a movie appears on.',
  }),
  getMoviesBoxoffice: oc.route({
    method: 'GET',
    path: '/movies/boxoffice',
    tags: ['Movies'],
    summary: 'Get the weekend box office',
    description:
      '#### &#10024; Extended Info\n\nReturns the top 10 grossing movies in the U.S. box office last weekend. Updated every Monday morning.',
  }),
  getMoviesCollectedPeriod: oc
    .route({
      method: 'GET',
      path: '/movies/collected/{period}',
      tags: ['Movies'],
      summary: 'Get the most Collected movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getMoviesPlayedPeriod: oc
    .route({
      method: 'GET',
      path: '/movies/played/{period}',
      tags: ['Movies'],
      summary: 'Get the most played movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple times) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getMoviesPopular: oc.route({
    method: 'GET',
    path: '/movies/popular',
    tags: ['Movies'],
    summary: 'Get popular movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular movies. Popularity is calculated using the rating percentage and the number of ratings.',
  }),
  getMoviesRecommendedPeriod: oc
    .route({
      method: 'GET',
      path: '/movies/recommended/{period}',
      tags: ['Movies'],
      summary: 'Get the most recommended movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getMoviesTrending: oc.route({
    method: 'GET',
    path: '/movies/trending',
    tags: ['Movies'],
    summary: 'Get trending movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all movies being watched right now. Movies with the most users are returned first.',
  }),
  getMoviesUpdatesIdStartDate: oc
    .route({
      method: 'GET',
      path: '/movies/updates/id/{start_date}',
      tags: ['Movies'],
      summary: 'Get recently updated movie Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all movie Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getMoviesUpdatesStartDate: oc
    .route({
      method: 'GET',
      path: '/movies/updates/{start_date}',
      tags: ['Movies'],
      summary: 'Get recently updated movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all movies updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getMoviesWatchedPeriod: oc
    .route({
      method: 'GET',
      path: '/movies/watched/{period}',
      tags: ['Movies'],
      summary: 'Get the most watched movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getMoviesId: oc
    .route({
      method: 'GET',
      path: '/movies/{id}',
      tags: ['Movies'],
      summary: 'Get a movie',
      description:
        "#### &#10024; Extended Info\n\nReturns a single movie's details.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `released`, `in production`, `post production`, `planned`, `rumored`, or `canceled`.",
      successDescription: '```\n/movies/tron-legacy-2010?extended=full\n```',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdAliases: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/aliases',
      tags: ['Movies'],
      summary: 'Get all movie aliases',
      description:
        'Returns all title aliases for a movie.  Includes country where name is different.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdCommentsSort: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/comments/{sort}',
      tags: ['Movies'],
      summary: 'Get all movie comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a movie. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
    })
    .input(
      z.object({
        id: z.string(),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    ),
  getMoviesIdListsTypeSort: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/lists/{type}/{sort}',
      tags: ['Movies'],
      summary: 'Get lists containing this movie',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this movie. By default, `personal` lists are returned sorted by the most `popular`.',
    })
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['all', 'personal', 'official', 'watchlists', 'recommendations']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
  getMoviesIdPeople: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/people',
      tags: ['Movies'],
      summary: 'Get all people for a movie',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a movie. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdRatings: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/ratings',
      tags: ['Movies'],
      summary: 'Get movie ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a movie.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdRelated: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/related',
      tags: ['Movies'],
      summary: 'Get related movies',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar movies.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdReleasesCountry: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/releases/{country}',
      tags: ['Movies'],
      summary: 'Get all movie releases',
      description:
        'Returns all releases for a movie including country, certification, release date, release type, and note. The release type can be set to `unknown`, `premiere`, `limited`, `theatrical`, `digital`, `physical`, or `tv`. The `note` might have optional info such as the film festival name for a `premiere` release or Blu-ray specs for a `physical` release. We pull this info from [TMDB](https://developers.themoviedb.org/3/movies/get-movie-release-dates).',
    })
    .input(z.object({ id: z.string(), country: z.string() })),
  getMoviesIdStats: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/stats',
      tags: ['Movies'],
      summary: 'Get movie stats',
      description: 'Returns lots of movie stats.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdStudios: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/studios',
      tags: ['Movies'],
      summary: 'Get movie studios',
      description: 'Returns all studios for a movie.',
    })
    .input(z.object({ id: z.string() })),
  getMoviesIdTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/translations/{language}',
      tags: ['Movies'],
      summary: 'Get all movie translations',
      description:
        'Returns all translations for a movie, including language and translated values for title, tagline and overview.',
    })
    .input(z.object({ id: z.string(), language: z.string() })),
  getMoviesIdWatching: oc
    .route({
      method: 'GET',
      path: '/movies/{id}/watching',
      tags: ['Movies'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this movie right now.',
    })
    .input(z.object({ id: z.string() })),
  getNetworks: oc.route({
    method: 'GET',
    path: '/networks',
    tags: ['Networks'],
    summary: 'Get networks',
    description: 'Get a list of all TV networks, including the name.',
  }),
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['Authentication - OAuth'],
      summary: 'Authorize Application',
      description:
        "Construct then redirect to this URL. The Trakt website will request permissions for your app, which the user needs to approve. If the user isn't signed into Trakt, it will ask them to do so. Send `signup=true` if you prefer the account sign up page to be the default.\n\n**Note:** You should use the normal **https://trakt.tv** hostname when creating this URL and not the API URL.",
    })
    .input(
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string().exactOptional(),
      }),
    ),
  postOauthDeviceCode: oc
    .route({
      method: 'POST',
      path: '/oauth/device/code',
      tags: ['Authentication - Devices'],
      summary: 'Generate new device codes',
      description:
        'Generate new codes to start the device authentication process. The `device_code` and `interval` will be used later to poll for the `access_token`. The `user_code` and `verification_url` should be presented to the user as mentioned in the flow steps above.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |',
    })
    .input(
      z
        .object({ client_id: z.string().exactOptional() })
        .meta({
          examples: [
            { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
          ],
        }),
    ),
  postOauthDeviceToken: oc
    .route({
      method: 'POST',
      path: '/oauth/device/token',
      tags: ['Authentication - Devices'],
      summary: 'Poll for the access_token',
      description:
        'Use the `device_code` and poll at the `interval` (in seconds) to check if the user has authorized you app. Use `expires_in` to stop polling after that many seconds, and gracefully instruct the user to restart the process. **It is important to poll at the correct interval and also stop polling when expired.**\n\nWhen you receive a `200` success response, save the `access_token` so your app can authenticate the user in methods that require it. The `access_token` is valid for 3 months. Save and use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. Check below for all the error codes that you should handle.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `code` <span style="color:red;">*</a> | string | `device_code` from the initial method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n\n####  Status Codes\n\nThis method will send various HTTP status codes that you should handle accordingly.\n\n| Code | Description |\n|---|---|\n| `200` | Success - *save the `access_token`*\n| `400` | Pending - *waiting for the user to authorize your app*\n| `404` | Not Found - *invalid `device_code`*\n| `409` | Already Used - *user already approved this code*\n| `410` | Expired - *the tokens have expired, restart the process*\n| `418` | Denied - *user explicitly denied this code*\n| `429` | Slow Down - *your app is polling too quickly*',
    })
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          code: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    ),
  postOauthRevoke: oc
    .route({
      method: 'POST',
      path: '/oauth/revoke',
      tags: ['Authentication - OAuth'],
      summary: 'Revoke an access_token',
      description:
        'An `access_token` can be revoked when a user signs out of their Trakt account in your app. This is not required, but might improve the user experience so the user doesn\'t have an unused app connection hanging around.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `token` <span style="color:red;">*</a> | string | A valid OAuth `access_token`. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |',
    })
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          token: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    ),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['Authentication - OAuth'],
      summary: 'Exchange refresh_token for access_token',
      description:
        'Use the `refresh_token` to get a new `access_token` without asking the user to re-authenticate. The `access_token` is valid for 3 months before it needs to be refreshed again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `refresh_token` <span style="color:red;">*</a> | string | Saved from the initial token method. |\n| `client_id` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `client_secret` <span style="color:red;">*</a> | string | Get this from your app settings. |\n| `redirect_uri` <span style="color:red;">*</a> | string | URI specified in your app settings. |\n| `grant_type` <span style="color:red;">* </a> | string | `refresh_token` |',
      successDescription: "If the `refresh_token` is valid, you'll get the `access_token` back.",
    })
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          grant_type: z.string().exactOptional(),
          redirect_uri: z.string().exactOptional(),
          refresh_token: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              grant_type: 'refresh_token',
              redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
              refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    ),
  getPeopleUpdatesIdStartDate: oc
    .route({
      method: 'GET',
      path: '/people/updates/id/{start_date}',
      tags: ['People'],
      summary: 'Get recently updated people Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all people Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getPeopleUpdatesStartDate: oc
    .route({
      method: 'GET',
      path: '/people/updates/{start_date}',
      tags: ['People'],
      summary: 'Get recently updated people',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all people updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['People'],
      summary: 'Get a single person',
      description:
        "#### &#10024; Extended Info\n\nReturns a single person's details.\n\n#### Gender\n\nIf available, the `gender` property will be set to `male`, `female`, or `non_binary`.\n\n#### Known For Department\n\nIf available, the `known_for_department` property will be set to `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, or `editing`. Many people have credits across departments, `known_for` allows you to select their default credits more accurately.",
      successDescription: '```\n/people/bryan-cranston?extended=full\n```',
    })
    .input(z.object({ id: z.string() })),
  getPeopleIdListsTypeSort: oc
    .route({
      method: 'GET',
      path: '/people/{id}/lists/{type}/{sort}',
      tags: ['People'],
      summary: 'Get lists containing this person',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this person. By default, `personal` lists are returned sorted by the most `popular`.',
    })
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['all', 'personal', 'official']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
  getPeopleIdMovies: oc
    .route({
      method: 'GET',
      path: '/people/{id}/movies',
      tags: ['People'],
      summary: 'Get movie credits',
      description:
        '#### &#10024; Extended Info\n\nReturns all movies where this person is in the `cast` or `crew`. Each `cast` object will have a `characters` array and a standard `movie` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `movie` object.',
    })
    .input(z.object({ id: z.string() })),
  getPeopleIdShows: oc
    .route({
      method: 'GET',
      path: '/people/{id}/shows',
      tags: ['People'],
      summary: 'Get show credits',
      description:
        '#### &#10024; Extended Info\n\nReturns all shows where this person is in the `cast` or `crew`, including the `episode_count` for which they appear. Each `cast` object will have a `characters` array and a standard `show` object. If `series_regular` is `true`, this person is a series regular and not simply a guest star.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `show` object.',
    })
    .input(z.object({ id: z.string() })),
  getRecommendationsMovies: oc
    .route({
      method: 'GET',
      path: '/recommendations/movies',
      tags: ['Recommendations'],
      summary: 'Get movie recommendations',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nMovie recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out movies the user has already collected or `ignore_watchlisted=true` to filter out movies the user has already watchlisted.',
    })
    .input(
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
  deleteRecommendationsMoviesId: oc
    .route({
      method: 'DELETE',
      path: '/recommendations/movies/{id}',
      tags: ['Recommendations'],
      summary: 'Hide a movie recommendation',
      description:
        '#### &#128274; OAuth Required\n\nHide a movie from getting recommended anymore.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getRecommendationsShows: oc
    .route({
      method: 'GET',
      path: '/recommendations/shows',
      tags: ['Recommendations'],
      summary: 'Get show recommendations',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nTV show recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out shows the user has already collected or `ignore_watchlisted=true` to filter out shows the user has already watchlisted.',
    })
    .input(
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
  deleteRecommendationsShowsId: oc
    .route({
      method: 'DELETE',
      path: '/recommendations/shows/{id}',
      tags: ['Recommendations'],
      summary: 'Hide a show recommendation',
      description: '#### &#128274; OAuth Required\n\nHide a show from getting recommended anymore.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  postScrobblePause: oc
    .route({
      method: 'POST',
      path: '/scrobble/pause',
      tags: ['Scrobble'],
      summary: 'Pause watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is paused. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position. Unpause a video by calling the [**/scrobble/start**](/reference/scrobble/start/) method again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      successStatus: 201,
    })
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 75,
            },
          ],
        }),
    ),
  postScrobbleStart: oc
    .route({
      method: 'POST',
      path: '/scrobble/start',
      tags: ['Scrobble'],
      summary: 'Start watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video initially starts playing or is unpaused. This will remove any playback progress if it exists.\n\n**Note:** A watching status will auto expire after the remaining runtime has elapsed. There is no need to call this method again while continuing to watch the same item.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      successStatus: 201,
    })
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 1.25,
            },
          ],
        }),
    ),
  postScrobbleStop: oc
    .route({
      method: 'POST',
      path: '/scrobble/stop',
      tags: ['Scrobble'],
      summary: 'Stop or finish watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is stopped or finishes playing on its own. If the progress is above 80%, the video will be scrobbled and the `action` will be set to **scrobble**. A unique history `id` (64-bit integer) will be returned and can be used to reference this `scrobble` directly.\n\nIf the progress is less than 80%, it will be treated as a *pause* and the `action` will be set to **pause**. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position.\n\n**Note:** If you prefer to use a threshold higher than 80%, you should use [**/scrobble/pause**](/reference/scrobble/pause/) yourself so it doesn\'t create duplicate scrobbles.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | flloat | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n**Note:** If the same item was just scrobbled, a `409` HTTP status code will returned to avoid scrobbling a duplicate. The response will contain a `watched_at` timestamp when the item was last scrobbled and a `expires_at` timestamp when the item can be scrobbled again.',
      successStatus: 201,
    })
    .input(
      z
        .object({
          app_date: z.string().exactOptional(),
          app_version: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          progress: z.number().exactOptional(),
        })
        .meta({
          examples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              progress: 99.9,
            },
          ],
        }),
    ),
  getSearchIdTypeId: oc
    .route({
      method: 'GET',
      path: '/search/{id_type}/{id}',
      tags: ['Search'],
      summary: 'Get ID lookup results',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nLookup items by their Trakt, IMDB, TMDB, or TVDB ID. If you use the search url without a `type` it might return multiple items if the `id_type` is not globally unique. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n| Type | URL |\n|---|---|\n| `trakt` | `/search/trakt/:id` |\n|  | `/search/trakt/:id?type=movie` |\n|  | `/search/trakt/:id?type=show` |\n|  | `/search/trakt/:id?type=episode` |\n|  | `/search/trakt/:id?type=person` |\n| `imdb` | `/search/imdb/:id` |\n| `tmdb` | `/search/tmdb/:id` |\n|  | `/search/tmdb/:id?type=movie` |\n|  | `/search/tmdb/:id?type=show` |\n|  | `/search/tmdb/:id?type=episode` |\n|  | `/search/tmdb/:id?type=person` |\n| `tvdb` | `/search/tvdb/:id` |\n|  | `/search/tvdb/:id?type=show` |\n|  | `/search/tvdb/:id?type=episode` |',
      successDescription: '```\n/search/trakt/12601?type=movie\n/search/imdb/tt1104001\n```',
    })
    .input(
      z.object({
        id_type: z.enum(['trakt', 'imdb', 'tmdb', 'tvdb']),
        id: z.string(),
        type: z.enum(['movie', 'show', 'episode', 'person', 'list']).exactOptional(),
      }),
    ),
  getSearchType: oc
    .route({
      method: 'GET',
      path: '/search/{type}',
      tags: ['Search'],
      summary: 'Get text query results',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nSearch all text fields that a media object contains (i.e. title, overview, etc). Results are ordered by the most relevant score. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n#### Special Characters\n\nOur search engine (Solr) gives the following characters special meaning when they appear in a query:\n\n`+ - && || ! ( ) { } [ ] ^ " ~ * ? : /`\n\nTo interpret any of these characters literally (and not as a special character), precede the character with a backslash `\\` character.\n\n#### Search Fields\n\nBy default, all text fields are used to search for the `query`. You can optionally specify the `fields` parameter with a single value or comma delimited string for multiple fields. Each `type` has specific `fields` that can be specified. This can be useful if you want to support more strict searches (i.e. title only).\n\n| Type | Field |\n|---|---|\n| `movie` | `title` |\n|  | `tagline` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `show` | `title` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `episode` | `title` |\n|  | `overview` |\n| `person` | `name` |\n|  | `biography` |\n| `list` | `name` |\n|  | `description` |',
      successDescription: '```\n/search/movie,show,episode,person,list?query=tron\n```',
    })
    .input(
      z.object({ type: z.enum(['movie', 'show', 'episode', 'person', 'list']), query: z.string() }),
    ),
  getShowsAnticipated: oc.route({
    method: 'GET',
    path: '/shows/anticipated',
    tags: ['Shows'],
    summary: 'Get the most anticipated shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated shows based on the number of lists a show appears on.',
  }),
  getShowsCollectedPeriod: oc
    .route({
      method: 'GET',
      path: '/shows/collected/{period}',
      tags: ['Shows'],
      summary: 'Get the most collected shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getShowsPlayedPeriod: oc
    .route({
      method: 'GET',
      path: '/shows/played/{period}',
      tags: ['Shows'],
      summary: 'Get the most played shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple episodes multiple times) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getShowsPopular: oc.route({
    method: 'GET',
    path: '/shows/popular',
    tags: ['Shows'],
    summary: 'Get popular shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular shows. Popularity is calculated using the rating percentage and the number of ratings.',
  }),
  getShowsRecommendedPeriod: oc
    .route({
      method: 'GET',
      path: '/shows/recommended/{period}',
      tags: ['Shows'],
      summary: 'Get the most recommended shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getShowsTrending: oc.route({
    method: 'GET',
    path: '/shows/trending',
    tags: ['Shows'],
    summary: 'Get trending shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all shows being watched right now. Shows with the most users are returned first.',
  }),
  getShowsUpdatesIdStartDate: oc
    .route({
      method: 'GET',
      path: '/shows/updates/id/{start_date}',
      tags: ['Shows'],
      summary: 'Get recently updated show Trakt IDs',
      description:
        '#### &#128196; Pagination\n\nReturns all show Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getShowsUpdatesStartDate: oc
    .route({
      method: 'GET',
      path: '/shows/updates/{start_date}',
      tags: ['Shows'],
      summary: 'Get recently updated shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all shows updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
    })
    .input(z.object({ start_date: z.string() })),
  getShowsWatchedPeriod: oc
    .route({
      method: 'GET',
      path: '/shows/watched/{period}',
      tags: ['Shows'],
      summary: 'Get the most watched shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
    })
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) })),
  getShowsId: oc
    .route({
      method: 'GET',
      path: '/shows/{id}',
      tags: ['Shows'],
      summary: 'Get a single show',
      description:
        "#### &#10024; Extended Info\n\nReturns a single shows's details. If you request extended info, the `airs` object is relative to the show's country. You can use the `day`, `time`, and `timezone` to construct your own date then convert it to whatever timezone your user is in.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `returning series` (airing right now),  `continuing` (airing right now), `in production` (airing soon), `planned` (in development), `upcoming` (in development),  `pilot`, `canceled`, or `ended`.",
      successDescription: '```\n/shows/game-of-thrones?extended=full\n```',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdAliases: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/aliases',
      tags: ['Shows'],
      summary: 'Get all show aliases',
      description:
        'Returns all title aliases for a show.  Includes country where name is different.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdCertifications: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/certifications',
      tags: ['Shows'],
      summary: 'Get all show certifications',
      description: 'Returns all content certifications for a show, including the country.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdCommentsSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/comments/{sort}',
      tags: ['Shows'],
      summary: 'Get all show comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a show. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
    })
    .input(
      z.object({
        id: z.string(),
        sort: z.enum([
          'newest',
          'oldest',
          'likes',
          'replies',
          'highest',
          'lowest',
          'plays',
          'watched',
        ]),
      }),
    ),
  getShowsIdLastEpisode: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/last_episode',
      tags: ['Shows'],
      summary: 'Get last episode',
      description:
        '#### &#10024; Extended Info\n\nReturns the most recently aired episode. If no episode is found, a `204` HTTP status code will be returned.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdListsTypeSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/lists/{type}/{sort}',
      tags: ['Shows'],
      summary: 'Get lists containing this show',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this show. By default, `personal` lists are returned sorted by the most `popular`.',
    })
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['all', 'personal', 'official', 'watchlists', 'recommendations']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
  getShowsIdNextEpisode: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/next_episode',
      tags: ['Shows'],
      summary: 'Get next episode',
      description:
        '#### &#10024; Extended Info\n\nReturns the next scheduled to air episode. If no episode is found, a `204` HTTP status code will be returned.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdPeople: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/people',
      tags: ['Shows'],
      summary: 'Get all people for a show',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a show, including the `episode_count` for which they appears. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the show.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      successDescription: '```\n/shows/game-of-thrones/people?extended=guest_stars\n```',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdProgressCollection: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/progress/collection',
      tags: ['Shows'],
      summary: 'Get show collection progress',
      description:
        "#### &#128274; OAuth Required\n\nReturns collection progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should collect, if there are no upcoming episodes it will be set to `null`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has collected, even if they've collected older episodes more recently. To use their last collected episode for these calculations, set the `last_activity` flag to `collected`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
    })
    .input(
      z.object({
        id: z.string(),
        hidden: z.string().exactOptional(),
        specials: z.string().exactOptional(),
        count_specials: z.string().exactOptional(),
      }),
    ),
  getShowsIdProgressWatched: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/progress/watched',
      tags: ['Shows'],
      summary: 'Get show watched progress',
      description:
        "#### &#128274; OAuth Required\n\nReturns watched progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should watch, if there are no upcoming episodes it will be set to `null`. If not `null`, the `reset_at` date is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has watched, even if they've watched older episodes more recently. To use their last watched episode for these calculations, set the `last_activity` flag to `watched`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
    })
    .input(
      z.object({
        id: z.string(),
        hidden: z.string().exactOptional(),
        specials: z.string().exactOptional(),
        count_specials: z.string().exactOptional(),
      }),
    ),
  postShowsIdProgressWatchedReset: oc
    .route({
      method: 'POST',
      path: '/shows/{id}/progress/watched/reset',
      tags: ['Shows'],
      summary: 'Reset show progress',
      description:
        "#### &#128274; OAuth Required 🔥 VIP Only\n\nReset a show's progress when the user started re-watching the show. You can optionally specify the `reset_at` date to have it calculate progress from that specific date onwards.",
    })
    .input(z.object({ id: z.string() })),
  deleteShowsIdProgressWatchedReset: oc
    .route({
      method: 'DELETE',
      path: '/shows/{id}/progress/watched/reset',
      tags: ['Shows'],
      summary: 'Undo reset show progress',
      description:
        '#### &#128274; OAuth Required 🔥 VIP Only\n\nUndo the reset and have watched progress use all watched history for the show.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getShowsIdRatings: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/ratings',
      tags: ['Shows'],
      summary: 'Get show ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a show.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdRelated: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/related',
      tags: ['Shows'],
      summary: 'Get related shows',
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar shows.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdSeasons: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons',
      tags: ['Seasons'],
      summary: 'Get all seasons for a show',
      description:
        '#### &#10024; Extended Info\n\nReturns all seasons for a show including the number of episodes in each season.\n\n#### Episodes\n\nIf you add `?extended=episodes` to the URL, it will return all episodes for all seasons.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      successDescription: '```\n/shows/game-of-thrones/seasons?extended=episodes\n```',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdSeasonsSeason: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}',
      tags: ['Seasons'],
      summary: 'Get single season for a show',
      description:
        "#### &#10024; Extended Info\n\nReturns all episodes for a specific season of a show.\n\n#### Translations\n\nIf you'd like to included translated episode titles and overviews in the response, include the `translations` parameter in the URL. Include all languages by setting the parameter to `all` or use a specific 2 digit country language code to further limit it.\n\n**Note:** This returns a lot of data, so please only use this parameter if you actually need it!",
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        translations: z.string().exactOptional(),
      }),
    ),
  getShowsIdSeasonsSeasonCommentsSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/comments/{sort}',
      tags: ['Seasons'],
      summary: 'Get all season comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a season. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sort: z.enum([
          'newest',
          'oldest',
          'likes',
          'replies',
          'highest',
          'lowest',
          'plays',
          'watched',
        ]),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisode: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}',
      tags: ['Episodes'],
      summary: 'Get a single episode for a show',
      description:
        "#### &#10024; Extended Info\n\nReturns a single episode's details. All date and times are in UTC and were calculated using the episode's `air_date` and show's `country` and `air_time`.\n\n**Note:** If the `first_aired` is unknown, it will be set to `null`.",
      successDescription: '```\n/shows/game-of-thrones/seasons/1/episodes/1?extended=full\n```',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/comments/{sort}',
      tags: ['Episodes'],
      summary: 'Get all episode comments',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for an episode. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/lists/{type}/{sort}',
      tags: ['Episodes'],
      summary: 'Get lists containing this episode',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this episode. By default, `personal` lists are returned sorted by the most `popular`.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['all', 'personal', 'official', 'watchlists']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodePeople: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/people',
      tags: ['Episodes'],
      summary: 'Get all people for an episode',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for an episode. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in the episode.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      successDescription:
        '```\n/shows/game-of-thrones/seasons/1/episodes/1/people?extended=guest_stars\n```',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeRatings: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/ratings',
      tags: ['Episodes'],
      summary: 'Get episode ratings',
      description: 'Returns rating (between 0 and 10) and distribution for an episode.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeStats: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/stats',
      tags: ['Episodes'],
      summary: 'Get episode stats',
      description: 'Returns lots of episode stats.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/translations/{language}',
      tags: ['Episodes'],
      summary: 'Get all episode translations',
      description:
        'Returns all translations for an episode, including language and translated values for title and overview.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        language: z.string(),
      }),
    ),
  getShowsIdSeasonsSeasonEpisodesEpisodeWatching: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/episodes/{episode}/watching',
      tags: ['Episodes'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this episode right now.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonListsTypeSort: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/lists/{type}/{sort}',
      tags: ['Seasons'],
      summary: 'Get lists containing this season',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this season. By default, `personal` lists are returned sorted by the most `popular`.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['all', 'personal', 'official', 'watchlists']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
  getShowsIdSeasonsSeasonPeople: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/people',
      tags: ['Seasons'],
      summary: 'Get all people for a season',
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a season, including the `episode_count` for which they appear. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions).. Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the season.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      successDescription: '```\n/shows/game-of-thrones/seasons/1/people?extended=guest_stars\n```',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonRatings: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/ratings',
      tags: ['Seasons'],
      summary: 'Get season ratings',
      description: 'Returns rating (between 0 and 10) and distribution for a season.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonStats: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/stats',
      tags: ['Seasons'],
      summary: 'Get season stats',
      description: 'Returns lots of season stats.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdSeasonsSeasonTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/translations/{language}',
      tags: ['Seasons'],
      summary: 'Get all season translations',
      description:
        'Returns all translations for an season, including language and translated values for title and overview.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        language: z.string(),
      }),
    ),
  getShowsIdSeasonsSeasonWatching: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/seasons/{season}/watching',
      tags: ['Seasons'],
      summary: 'Get users watching right now',
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this season right now.',
    })
    .input(
      z.object({
        id: z.string(),
        season: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getShowsIdStats: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/stats',
      tags: ['Shows'],
      summary: 'Get show stats',
      description: 'Returns lots of show stats.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdStudios: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/studios',
      tags: ['Shows'],
      summary: 'Get show studios',
      description: 'Returns all studios for a show.',
    })
    .input(z.object({ id: z.string() })),
  getShowsIdTranslationsLanguage: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/translations/{language}',
      tags: ['Shows'],
      summary: 'Get all show translations',
      description:
        'Returns all translations for a show, including language and translated values for title and overview.',
    })
    .input(z.object({ id: z.string(), language: z.string() })),
  getShowsIdWatching: oc
    .route({
      method: 'GET',
      path: '/shows/{id}/watching',
      tags: ['Shows'],
      summary: 'Get users watching right now',
      description: '#### &#10024; Extended Info\n\nReturns all users watching this show right now.',
    })
    .input(z.object({ id: z.string() })),
  postSyncCollection: oc
    .route({
      method: 'POST',
      path: '/sync/collection',
      tags: ['Sync'],
      summary: 'Add items to collection',
      description:
        '#### &#128274; OAuth Required\n\nAdd items to a user\'s collection. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be collected. If seasons are specified, all episodes in those seasons will be collected.\n\nSend a `collected_at` UTC datetime to mark items as collected in the past. You can also send additional metadata about the media itself to have a very accurate collection. Showcase what is available to watch from your epic HD DVD collection down to your downloaded iTunes movies.\n\n**Note:** You can resend items already in your collection and they will be updated with any new values. This includes the `collected_at` and any other metadata.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie`, `show`, or `episode` object. |\n| `collected_at` | datetime | UTC datetime when the item was collected. Set to `released` to automatically use the inital release date + runtime *(episodes only)*). |\n| `media_type` | string | Set to `digital`, `bluray`, `hddvd`, `dvd`, `vcd`, `vhs`, `betamax`, or `laserdisc`. |\n| `resolution` | string | Set to `uhd_4k`, `hd_1080p`, `hd_1080i`, `hd_720p`, `sd_480p`, `sd_480i`, `sd_576p`, or `sd_576i`. |\n| `hdr` | string | Set to `dolby_vision`, `hdr10`, `hdr10_plus`, or `hlg`. |\n| `audio` | string | Set to `dolby_digital`, `dolby_digital_plus`, `dolby_digital_plus_atmos`, `dolby_truehd`, `dolby_atmos` *(Dolby TrueHD Atmos)*, `dolby_prologic`, `dts`, `dts_ma`, `dts_hr`, `dts_x`, `auro_3d`, `mp3`, `mp2`, `aac`, `lpcm`, `ogg` *(Ogg Vorbis)*, `ogg_opus`, `wma`, or `flac`. |\n| `audio_channels` | string | Set to `1.0`, `2.0`, `2.1`, `3.0`, `3.1`, `4.0`, `4.1`, `5.0`, `5.1`, `5.1.2`, `5.1.4`, `6.1`, `7.1`, `7.1.2`, `7.1.4`, `9.1`, or `10.1` |\n| `3d` | boolean | Set `true` if in 3D. |',
      successStatus: 201,
    })
    .input(
      z
        .object({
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
                audio: z.string().exactOptional(),
                audio_channels: z.string().exactOptional(),
                collected_at: z.string().exactOptional(),
                hdr: z.string().exactOptional(),
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                media_type: z.string().exactOptional(),
                resolution: z.string().exactOptional(),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z
                      .array(
                        z.object({
                          audio: z.string().exactOptional(),
                          audio_channels: z.string().exactOptional(),
                          media_type: z.string().exactOptional(),
                          number: z.number(),
                          resolution: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  audio: 'dts_ma',
                  audio_channels: '5.1',
                  collected_at: '2014-09-01T09:10:11.000Z',
                  hdr: 'dolby_vision',
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  media_type: 'digital',
                  resolution: 'uhd_4k',
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        {
                          audio: 'dolby_digital_plus',
                          audio_channels: '5.1',
                          media_type: 'bluray',
                          number: 1,
                          resolution: 'hd_1080p',
                        },
                        { number: 2 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  postSyncCollectionRemove: oc
    .route({
      method: 'POST',
      path: '/sync/collection/remove',
      tags: ['Sync'],
      summary: 'Remove items from collection',
      description:
        "#### &#128274; OAuth Required\n\nRemove one or more items from a user's collection.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
    })
    .input(
      z
        .object({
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  getSyncCollectionType: oc
    .route({
      method: 'GET',
      path: '/sync/collection/{type}',
      tags: ['Sync'],
      summary: 'Get collection',
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
      successDescription: '```\n/sync/collection/shows?extended=metadata\n```',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  postSyncHistory: oc
    .route({
      method: 'POST',
      path: '/sync/history',
      tags: ['Sync'],
      summary: 'Add items to watched history',
      description:
        "#### &#128274; OAuth Required\n\nAdd items to a user's watch history. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be added. If seasons are specified, only episodes in those seasons will be added.\n\nSend a `watched_at` UTC datetime to mark items as watched in the past. This is useful for syncing past watches from a media center.\n\n**Note:** Please be careful with sending duplicate data. We don't verify the `item` + `watched_at` to ensure it's unique, it is up to your app to veify this and not send duplicate plays.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style=\"color:red;\">*</a> | object | `movie`, `show`, or `episode` object. |\n| `watched_at` | datetime | UTC datetime when the item was watched. Set to `released` to automatically use the initial release date + runtime *(episodes only)*. |",
      successStatus: 201,
    })
    .input(
      z
        .object({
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
                watched_at: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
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
                watched_at: z.string().exactOptional(),
                year: z.number().exactOptional(),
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
                watched_at: z.string().exactOptional(),
              }),
            )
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
                seasons: z.array(
                  z.object({
                    episodes: z
                      .array(
                        z.object({ number: z.number(), watched_at: z.string().exactOptional() }),
                      )
                      .exactOptional(),
                    number: z.number(),
                    watched_at: z.string().exactOptional(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [
                {
                  ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 },
                  watched_at: '2014-09-01T09:10:11.000Z',
                },
              ],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  watched_at: '2014-09-01T09:10:11.000Z',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [
                {
                  ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 },
                  watched_at: '2019-01-02T09:10:11.000Z',
                },
              ],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3, watched_at: '2014-09-01T09:10:11.000Z' }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        { number: 1, watched_at: '2014-09-01T09:10:11.000Z' },
                        { number: 2 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  postSyncHistoryRemove: oc
    .route({
      method: 'POST',
      path: '/sync/history/remove',
      tags: ['Sync'],
      summary: 'Remove items from history',
      description:
        "#### &#128274; OAuth Required\n\nRemove items from a user's watch history including all watches, scrobbles, and checkins. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be removed. If seasons are specified, only episodes in those seasons will be removed.\n\nYou can also send a list of raw history `ids` _(64-bit integers)_ to delete single plays from the watched history. The [**/sync/history**](#reference/sync/get-history) method will return an individual `id` _(64-bit integer)_ for each history item.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `ids` | array | Array of history ids. |",
    })
    .input(
      z
        .object({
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
          ids: z.array(z.number()).exactOptional(),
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              ids: [4, 8, 15, 16, 23, 42],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  getSyncHistoryTypeId: oc
    .route({
      method: 'GET',
      path: '/sync/history/{type}/{id}',
      tags: ['Sync'],
      summary: 'Get watched history',
      description:
        '#### &#128274; OAuth Required &#128196; Pagination &#10024; Extended Info\n\nReturns movies and episodes that a user has watched, sorted by most recent. You can optionally limit the `type` to `movies` or `episodes`. The `id` _(64-bit integer)_ in each history item uniquely identifies the event and can be used to remove individual events by using the [**/sync/history/remove**](#reference/sync/remove-from-history/get-watched-history) method. The `action` will be set to `scrobble`, `checkin`, or `watch`.\n\nSpecify a `type` and trakt `id` to limit the history for just that item. If the `id` is valid, but there is no history, an empty array will be returned.\n\n| Example URL | Returns watches for... |\n|---|---|\n| `/history/movies/12601` | TRON: Legacy |\n| `/history/shows/1388` | All episodes of Breaking Bad |\n| `/history/seasons/3950` | All episodes of Breaking Bad: Season 1 |\n| `/history/episodes/73482` | Only episode 1 for Breaking Bad: Season 1 |',
      successDescription: '```\n/sync/history/episodes\n```',
    })
    .input(
      z.object({
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        start_at: z.string().exactOptional(),
        end_at: z.string().exactOptional(),
      }),
    ),
  getSyncLastActivities: oc.route({
    method: 'GET',
    path: '/sync/last_activities',
    tags: ['Sync'],
    summary: 'Get last activity',
    description:
      "#### &#128274; OAuth Required\n\nThis method is a useful first step in the syncing process. We recommended caching these dates locally, then you can compare to know exactly what data has changed recently. This can greatly optimize your syncs so you don't pull down a ton of data only to see nothing has actually changed.\n\n#### Account\n\n`settings_at` is set when the OAuth user updates any of their Trakt settings on the website. `followed_at` is set when another Trakt user follows or unfollows the OAuth user. `following_at` is set when the OAuth user follows or unfollows another Trakt user. `pending_at` is set when the OAuth user follows a private account, which requires their approval. `requested_at` is set when the OAuth user has a private account and someone requests to follow them.",
  }),
  deleteSyncPlaybackId: oc
    .route({
      method: 'DELETE',
      path: '/sync/playback/{id}',
      tags: ['Sync'],
      summary: 'Remove a playback item',
      description:
        "#### &#128274; OAuth Required\n\nRemove a playback item from a user's playback progress list. A `404` will be returned if the `id` is invalid.",
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getSyncPlaybackType: oc
    .route({
      method: 'GET',
      path: '/sync/playback/{type}',
      tags: ['Sync'],
      summary: 'Get playback progress',
      description:
        '#### &#128274; OAuth Required &#128196; Pagination Optional\n\nWhenever a scrobble is paused, the playback progress is saved. Use this progress to sync up playback across different media centers or apps. For example, you can start watching a movie in a media center, stop it, then resume on your tablet from the same spot. Each item will have the `progress` percentage between 0 and 100.\n\nYou can optionally specify a `type` to only get `movies` or `episodes`.\n\nBy default, all results will be returned. Pagination is optional and can be used for something like an "on deck" feature, or if you only need a limited data set.\n\n**Note:** We only save playback progress for the last 6 months.',
    })
    .input(
      z.object({
        type: z.enum(['movies', 'episodes']),
        start_at: z.string().exactOptional(),
        end_at: z.string().exactOptional(),
      }),
    ),
  postSyncRatings: oc
    .route({
      method: 'POST',
      path: '/sync/ratings',
      tags: ['Sync'],
      summary: 'Add new ratings',
      description:
        '#### &#128274; OAuth Required\n\nRate one or more items. Accepts shows, seasons, episodes and movies. If only a show is passed, only the show itself will be rated. If seasons are specified, all of those seasons will be rated.\n\nSend a `rated_at` UTC datetime to mark items as rated in the past. This is useful for syncing ratings from a media center.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie`, `show`, `season`, or `episode` object. |\n| `rating` <span style="color:red;">*</a> | integer | Between 1 and 10. |\n| `rated_at` | datetime | UTC datetime when the item was rated. |',
      successStatus: 201,
    })
    .input(
      z
        .object({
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
                rating: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                rated_at: z.string().exactOptional(),
                rating: z.number(),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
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
                rating: z.number().exactOptional(),
              }),
            )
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
                rating: z.number().exactOptional(),
                seasons: z.array(
                  z.object({
                    episodes: z
                      .array(z.object({ number: z.number(), rating: z.number() }))
                      .exactOptional(),
                    number: z.number(),
                    rating: z.number().exactOptional(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [
                { ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 }, rating: 7 },
              ],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  rated_at: '2014-09-01T09:10:11.000Z',
                  rating: 5,
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' }, rating: 10 },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 }, rating: 10 }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  rating: 10,
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3, rating: 9 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [
                    {
                      episodes: [
                        { number: 1, rating: 8 },
                        { number: 2, rating: 8 },
                      ],
                      number: 1,
                    },
                  ],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  postSyncRatingsRemove: oc
    .route({
      method: 'POST',
      path: '/sync/ratings/remove',
      tags: ['Sync'],
      summary: 'Remove ratings',
      description:
        '#### &#128274; OAuth Required\n\nRemove ratings for one or more items.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |',
    })
    .input(
      z
        .object({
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  getSyncRatingsTypeRating: oc
    .route({
      method: 'GET',
      path: '/sync/ratings/{type}/{rating}',
      tags: ['Sync'],
      summary: 'Get ratings',
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info\n\nGet a user's ratings filtered by `type`. You can optionally filter for a specific `rating` between 1 and 10. Send a comma separated string for `rating` if you need multiple ratings.",
      successDescription: '```\n/sync/ratings/episodes\n```',
    })
    .input(
      z.object({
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
    ),
  postSyncRecommendations: oc
    .route({
      method: 'POST',
      path: '/sync/recommendations',
      tags: ['Sync'],
      summary: 'Add items to personal recommendations',
      description:
        "#### &#128274; OAuth Required &#128513; Emojis\n\nIf the user only had 50 movies and TV shows to bring with them on a desert island, what would they be? These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation can optionally accept a `notes` *(255 maximum characters)* field explaining why the user recommended the item.\n\n#### Limits\n\nIf the user has recommended 50 items already, a `420` HTTP error code is returned. This limit applies to all users.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |",
      successStatus: 201,
    })
    .input(
      z
        .object({
          movies: z
            .array(
              z.object({
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                notes: z.string().exactOptional(),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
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
                notes: z.string().exactOptional(),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  notes: "One of Chritian Bale's most iconic roles.",
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  notes: 'I AM THE DANGER!',
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  title: 'The Walking Dead',
                  year: 2010,
                },
              ],
            },
          ],
        }),
    ),
  postSyncRecommendationsRemove: oc
    .route({
      method: 'POST',
      path: '/sync/recommendations/remove',
      tags: ['Sync'],
      summary: 'Remove items from personal recommendations',
      description:
        "#### &#128274; OAuth Required\n\nRemove items from a user's personal recommendations. These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |",
    })
    .input(
      z
        .object({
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
          shows: z
            .array(
              z.object({
                ids: z
                  .object({
                    imdb: z.string().exactOptional(),
                    slug: z.string().exactOptional(),
                    tmdb: z.number().exactOptional(),
                    trakt: z.number().exactOptional(),
                    tvdb: z.number().exactOptional(),
                  })
                  .exactOptional(),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
              ],
            },
          ],
        }),
    ),
  postSyncRecommendationsReorder: oc
    .route({
      method: 'POST',
      path: '/sync/recommendations/reorder',
      tags: ['Sync'],
      summary: 'Reorder personally recommended items',
      description:
        "#### &#128274; OAuth Required\n\nReorder all items on a user's personal recommendations by sending the updated `rank` of list item ids. Use the [**/sync/recommendations**](#reference/sync/get-personal-recommendations) method to get all list item ids.",
    })
    .input(
      z
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    ),
  getSyncRecommendationsTypeSort: oc
    .route({
      method: 'GET',
      path: '/sync/recommendations/{type}/{sort}',
      tags: ['Sync'],
      summary: 'Get personal recommendations',
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nIf the user only had 50 movies and TV shows to bring with them on a desert island, what would they be? These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation contains a `notes` field explaining why the user recommended the item.",
      successDescription: '```\n/sync/recommendations/shows\n```',
    })
    .input(
      z.object({
        type: z.enum(['movies', 'shows']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    ),
  getSyncWatchedType: oc
    .route({
      method: 'GET',
      path: '/sync/watched/{type}',
      tags: ['Sync'],
      summary: 'Get watched',
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
      successDescription: '```\n/sync/watched/shows?extended=noseasons\n```',
    })
    .input(z.object({ type: z.enum(['movies', 'shows']) })),
  postSyncWatchlist: oc
    .route({
      method: 'POST',
      path: '/sync/watchlist',
      tags: ['Sync'],
      summary: 'Add items to watchlist',
      description:
        "#### &#128274; OAuth Required &#128513; Emojis 🔥 VIP Enhanced\n\nAdd one of more items to a user's watchlist. Accepts shows, seasons, episodes and movies. If only a show is passed, only the show itself will be added. If seasons are specified, all of those seasons will be added.\n\n#### Notes\n\nEach watchlist item can optionally accept a `notes` *(255 maximum characters)* field with custom text. The user must be a [**Trakt VIP**](https://trakt.tv/vip) to send `notes`.\n\n#### Limits\n\nIf the user's watchlist limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
      successStatus: 201,
    })
    .input(
      z
        .object({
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
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                }),
                notes: z.string().exactOptional(),
                title: z.string().exactOptional(),
                year: z.number().exactOptional(),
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                notes: z.string().exactOptional(),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  notes: "One of Chritian Bale's most iconic roles.",
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  notes: 'I AM THE DANGER!',
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  postSyncWatchlistRemove: oc
    .route({
      method: 'POST',
      path: '/sync/watchlist/remove',
      tags: ['Sync'],
      summary: 'Remove items from watchlist',
      description:
        "#### &#128274; OAuth Required\n\nRemove one or more items from a user's watchlist.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
    })
    .input(
      z
        .object({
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
                ids: z.object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                  tvdb: z.number().exactOptional(),
                }),
                seasons: z.array(
                  z.object({
                    episodes: z.array(z.object({ number: z.number() })).exactOptional(),
                    number: z.number(),
                  }),
                ),
                title: z.string(),
                year: z.number(),
              }),
            )
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
              movies: [
                {
                  ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                  title: 'Batman Begins',
                  year: 2005,
                },
                { ids: { imdb: 'tt0000111' } },
              ],
              seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
              shows: [
                {
                  ids: {
                    imdb: 'tt0903747',
                    slug: 'breaking-bad',
                    tmdb: 1396,
                    trakt: 1,
                    tvdb: 81189,
                  },
                  title: 'Breaking Bad',
                  year: 2008,
                },
                {
                  ids: {
                    imdb: 'tt1520211',
                    slug: 'the-walking-dead',
                    tmdb: 1402,
                    trakt: 2,
                    tvdb: 153021,
                  },
                  seasons: [{ number: 3 }],
                  title: 'The Walking Dead',
                  year: 2010,
                },
                {
                  ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                  seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  title: 'Mad Men',
                  year: 2007,
                },
              ],
            },
          ],
        }),
    ),
  postSyncWatchlistReorder: oc
    .route({
      method: 'POST',
      path: '/sync/watchlist/reorder',
      tags: ['Sync'],
      summary: 'Reorder watchlist items',
      description:
        "#### &#128274; OAuth Required\n\nReorder all items on a user's watchlist by sending the updated `rank` of list item ids. Use the [**/sync/watchlist**](#reference/sync/get-watchlist) method to get all list item ids.",
    })
    .input(
      z
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    ),
  getSyncWatchlistTypeSort: oc
    .route({
      method: 'GET',
      path: '/sync/watchlist/{type}/{sort}',
      tags: ['Sync'],
      summary: 'Get watchlist',
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns all items in a user's watchlist filtered by type.\n\n#### Notes\n\nEach watchlist item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nBy default, all list items are sorted by `rank` `asc`. We send `X-Applied-Sort-By` and `X-Applied-Sort-How` headers to indicate how the results are actually being sorted.\n\nWe also send `X-Sort-By` and `X-Sort-How` headers which indicate the user's sort preference. Use these to to custom sort the watchlist _**in your app**_ for more advanced sort abilities we can't do in the API. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, and `votes`. Values for `X-Sort-How` include `asc` and `desc`.\n\n#### Auto Removal\n\nWhen an item is watched, it will be automatically removed from the watchlist. For shows and seasons, watching 1 episode will remove the entire show or season.\n\n_**The watchlist should not be used as a list of what the user is actively watching.**_\n\nUse a combination of the [**/sync/watched**](/reference/sync/get-watched) and [**/shows/:id/progress**](/reference/shows/watched-progress) methods to get what the user is actively watching.",
      successDescription: '```\n/sync/watchlist/episodes\n```',
    })
    .input(
      z.object({
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    ),
  getUsersHiddenSection: oc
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
    ),
  postUsersHiddenSection: oc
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
    ),
  postUsersHiddenSectionRemove: oc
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
    ),
  getUsersRequests: oc.route({
    method: 'GET',
    path: '/users/requests',
    tags: ['Users'],
    summary: 'Get follow requests',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending follow requests so they can either approve or deny them.",
  }),
  getUsersRequestsFollowing: oc.route({
    method: 'GET',
    path: '/users/requests/following',
    tags: ['Users'],
    summary: 'Get pending following requests',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending following requests that they're waiting for the other user's to approve.",
  }),
  postUsersRequestsId: oc
    .route({
      method: 'POST',
      path: '/users/requests/{id}',
      tags: ['Users'],
      summary: 'Approve follow request',
      description:
        '#### &#128274; OAuth Required\n\nApprove a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
    })
    .input(z.object({ id: z.string() })),
  deleteUsersRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/users/requests/{id}',
      tags: ['Users'],
      summary: 'Deny follow request',
      description:
        '#### &#128274; OAuth Required\n\nDeny a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getUsersSavedFiltersSection: oc
    .route({
      method: 'GET',
      path: '/users/saved_filters/{section}',
      tags: ['Users'],
      summary: 'Get saved filters',
      description:
        '#### &#128274; OAuth Required &#128196; Pagination 🔥 VIP Only\n\nGet all saved filters a user has created. The `path` and `query` can be used to construct an API path to retrieve the saved data. Think of this like a dynamically updated list.',
    })
    .input(z.object({ section: z.enum(['movies', 'shows', 'calendars', 'search']) })),
  getUsersSettings: oc.route({
    method: 'GET',
    path: '/users/settings',
    tags: ['Users'],
    summary: 'Retrieve settings',
    description:
      "#### &#128274; OAuth Required\n\nGet the user's settings so you can align your app's experience with what they're used to on the trakt website. A globally unique `uuid` is also returned, which can be used to identify the user locally in your app if needed. However, the `uuid` can't be used to retrieve data from the Trakt API.",
  }),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Get user profile',
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet a user's profile information. If the user is private, info will only be returned if you send OAuth and are either that user or an approved follower. Adding `?extended=vip` will return some additional VIP related fields so you can display the user's Trakt VIP status and year count.",
      successDescription: '```\n/users/sean?extended=vip\n```',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdCollectionType: oc
    .route({
      method: 'GET',
      path: '/users/{id}/collection/{type}',
      tags: ['Users'],
      summary: 'Get collection',
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
      successDescription: '```\n/users/sean/collection/shows?extended=metadata\n```',
    })
    .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) })),
  getUsersIdCommentsCommentTypeType: oc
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
    ),
  postUsersIdFollow: oc
    .route({
      method: 'POST',
      path: '/users/{id}/follow',
      tags: ['Users'],
      summary: 'Follow this user',
      description:
        '#### &#128274; OAuth Required\n\nIf the user has a private profile, the follow request will require approval (`approved_at` will be null). If a user is public, they will be followed immediately (`approved_at` will have a date).\n\n**Note:** If this user is already being followed, a `409` HTTP status code will returned.',
      successStatus: 201,
    })
    .input(z.object({ id: z.string() })),
  deleteUsersIdFollow: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/follow',
      tags: ['Users'],
      summary: 'Unfollow this user',
      description: '#### &#128274; OAuth Required\n\nUnfollow someone you already follow.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getUsersIdFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{id}/followers',
      tags: ['Users'],
      summary: 'Get followers',
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all followers including when the relationship began.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdFollowing: oc
    .route({
      method: 'GET',
      path: '/users/{id}/following',
      tags: ['Users'],
      summary: 'Get following',
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all user's they follow including when the relationship began.",
    })
    .input(z.object({ id: z.string() })),
  getUsersIdFriends: oc
    .route({
      method: 'GET',
      path: '/users/{id}/friends',
      tags: ['Users'],
      summary: 'Get friends',
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all friends for a user including when the relationship began. Friendship is a 2 way relationship where each user follows the other.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdHistoryTypeItemId: oc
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
    ),
  getUsersIdLikesType: oc
    .route({
      method: 'GET',
      path: '/users/{id}/likes/{type}',
      tags: ['Users'],
      summary: 'Get likes',
      description:
        '#### &#128274; OAuth Optional &#128196; Pagination\n\nGet items a user likes. This will return an array of standard media objects. You can optionally limit the `type` of results to return.\n\n#### Comment Media Objects\n\nIf you add `?extended=comments` to the URL, it will return media objects for each comment like.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      successDescription: '```\n/users/sean/likes/lists\n```',
    })
    .input(z.object({ id: z.string(), type: z.enum(['comments', 'lists']) })),
  getUsersIdLists: oc
    .route({
      method: 'GET',
      path: '/users/{id}/lists',
      tags: ['Users'],
      summary: "Get a user's personal lists",
      description:
        '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns all personal lists for a user. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items a specific list contains.',
    })
    .input(z.object({ id: z.string() })),
  postUsersIdLists: oc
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
    ),
  getUsersIdListsCollaborations: oc
    .route({
      method: 'GET',
      path: '/users/{id}/lists/collaborations',
      tags: ['Users'],
      summary: 'Get all lists a user can collaborate on',
      description:
        '#### &#128275; OAuth Optional\n\nReturns all lists a user can collaborate on. This gives full access to add, remove, and re-order list items. It essentially works just like a list owned by the user, just make sure to use the correct list owner `user` when building the API URLs.',
    })
    .input(z.object({ id: z.string() })),
  postUsersIdListsReorder: oc
    .route({
      method: 'POST',
      path: '/users/{id}/lists/reorder',
      tags: ['Users'],
      summary: "Reorder a user's lists",
      description:
        '#### &#128274; OAuth Required\n\nReorder all lists by sending the updated `rank` of list ids. Use the [**/users/:id/lists**](#reference/users/lists) method to get all list ids.',
    })
    .input(z.object({ id: z.string(), rank: z.array(z.number()).exactOptional() })),
  getUsersIdListsListId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/lists/{list_id}',
      tags: ['Users'],
      summary: 'Get personal list',
      description:
        '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns a single personal list. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items this list contains.',
    })
    .input(z.object({ id: z.string(), list_id: z.string() })),
  putUsersIdListsListId: oc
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
    ),
  deleteUsersIdListsListId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/lists/{list_id}',
      tags: ['Users'],
      summary: "Delete a user's personal list",
      description:
        '#### &#128274; OAuth Required\n\nRemove a personal list and all items it contains.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), list_id: z.string() })),
  getUsersIdListsListIdCommentsSort: oc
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
    ),
  postUsersIdListsListIdItems: oc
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
    ),
  postUsersIdListsListIdItemsRemove: oc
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
    ),
  postUsersIdListsListIdItemsReorder: oc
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
    ),
  getUsersIdListsListIdItemsType: oc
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
    ),
  postUsersIdListsListIdLike: oc
    .route({
      method: 'POST',
      path: '/users/{id}/lists/{list_id}/like',
      tags: ['Users'],
      summary: 'Like a list',
      description:
        '#### &#128274; OAuth Required\n\nVotes help determine popular lists. Only one like is allowed per list per user.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), list_id: z.string() })),
  deleteUsersIdListsListIdLike: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/lists/{list_id}/like',
      tags: ['Users'],
      summary: 'Remove like on a list',
      description: '#### &#128274; OAuth Required\n\nRemove a like on a list.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), list_id: z.string() })),
  getUsersIdListsListIdLikes: oc
    .route({
      method: 'GET',
      path: '/users/{id}/lists/{list_id}/likes',
      tags: ['Users'],
      summary: 'Get all users who liked a list',
      description:
        '#### &#128275; OAuth Optional &#128196; Pagination\n\nReturns all users who liked a list.',
    })
    .input(z.object({ id: z.string(), list_id: z.string() })),
  getUsersIdRatingsTypeRating: oc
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
    ),
  getUsersIdRecommendationsTypeSort: oc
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
    ),
  getUsersIdStats: oc
    .route({
      method: 'GET',
      path: '/users/{id}/stats',
      tags: ['Users'],
      summary: 'Get stats',
      description:
        '#### &#128275; OAuth Optional\n\nReturns stats about the movies, shows, and episodes a user has watched, collected, and rated.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdWatchedType: oc
    .route({
      method: 'GET',
      path: '/users/{id}/watched/{type}',
      tags: ['Users'],
      summary: 'Get watched',
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
      successDescription: '```\n/users/sean/watched/shows?extended=noseasons\n```',
    })
    .input(z.object({ id: z.string(), type: z.enum(['movies', 'shows']) })),
  getUsersIdWatching: oc
    .route({
      method: 'GET',
      path: '/users/{id}/watching',
      tags: ['Users'],
      summary: 'Get watching',
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns a movie or episode if the user is currently watching something.  If they are not, it returns no data and a `204` HTTP status code.',
      successDescription: 'Currently watching a `movie`.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdWatchlistTypeSort: oc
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
    ),
}
