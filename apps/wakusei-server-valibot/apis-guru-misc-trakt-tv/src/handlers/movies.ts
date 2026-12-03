import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMoviesAnticipated = os
  .route({
    method: 'GET',
    path: '/movies/anticipated',
    tags: ['Movies'],
    summary: 'Get the most anticipated movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated movies based on the number of lists a movie appears on.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesBoxoffice = os
  .route({
    method: 'GET',
    path: '/movies/boxoffice',
    tags: ['Movies'],
    summary: 'Get the weekend box office',
    description:
      '#### &#10024; Extended Info\n\nReturns the top 10 grossing movies in the U.S. box office last weekend. Updated every Monday morning.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesCollectedPeriod = os
  .route({
    method: 'GET',
    path: '/movies/collected/{period}',
    tags: ['Movies'],
    summary: 'Get the most Collected movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesPlayedPeriod = os
  .route({
    method: 'GET',
    path: '/movies/played/{period}',
    tags: ['Movies'],
    summary: 'Get the most played movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple times) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesPopular = os
  .route({
    method: 'GET',
    path: '/movies/popular',
    tags: ['Movies'],
    summary: 'Get popular movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular movies. Popularity is calculated using the rating percentage and the number of ratings.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesRecommendedPeriod = os
  .route({
    method: 'GET',
    path: '/movies/recommended/{period}',
    tags: ['Movies'],
    summary: 'Get the most recommended movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesTrending = os
  .route({
    method: 'GET',
    path: '/movies/trending',
    tags: ['Movies'],
    summary: 'Get trending movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all movies being watched right now. Movies with the most users are returned first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesUpdatesIdStartDate = os
  .route({
    method: 'GET',
    path: '/movies/updates/id/{start_date}',
    tags: ['Movies'],
    summary: 'Get recently updated movie Trakt IDs',
    description:
      '#### &#128196; Pagination\n\nReturns all movie Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
  })
  .input(v.object({ start_date: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesUpdatesStartDate = os
  .route({
    method: 'GET',
    path: '/movies/updates/{start_date}',
    tags: ['Movies'],
    summary: 'Get recently updated movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all movies updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
  })
  .input(v.object({ start_date: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesWatchedPeriod = os
  .route({
    method: 'GET',
    path: '/movies/watched/{period}',
    tags: ['Movies'],
    summary: 'Get the most watched movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesId = os
  .route({
    method: 'GET',
    path: '/movies/{id}',
    tags: ['Movies'],
    summary: 'Get a movie',
    description:
      "#### &#10024; Extended Info\n\nReturns a single movie's details.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `released`, `in production`, `post production`, `planned`, `rumored`, or `canceled`.",
    successDescription: '```\n/movies/tron-legacy-2010?extended=full\n```',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdAliases = os
  .route({
    method: 'GET',
    path: '/movies/{id}/aliases',
    tags: ['Movies'],
    summary: 'Get all movie aliases',
    description:
      'Returns all title aliases for a movie.  Includes country where name is different.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdCommentsSort = os
  .route({
    method: 'GET',
    path: '/movies/{id}/comments/{sort}',
    tags: ['Movies'],
    summary: 'Get all movie comments',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a movie. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
  })
  .input(
    v.object({
      id: v.string(),
      sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdListsTypeSort = os
  .route({
    method: 'GET',
    path: '/movies/{id}/lists/{type}/{sort}',
    tags: ['Movies'],
    summary: 'Get lists containing this movie',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this movie. By default, `personal` lists are returned sorted by the most `popular`.',
  })
  .input(
    v.object({
      id: v.string(),
      type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
      sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdPeople = os
  .route({
    method: 'GET',
    path: '/movies/{id}/people',
    tags: ['Movies'],
    summary: 'Get all people for a movie',
    description:
      '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a movie. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdRatings = os
  .route({
    method: 'GET',
    path: '/movies/{id}/ratings',
    tags: ['Movies'],
    summary: 'Get movie ratings',
    description: 'Returns rating (between 0 and 10) and distribution for a movie.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdRelated = os
  .route({
    method: 'GET',
    path: '/movies/{id}/related',
    tags: ['Movies'],
    summary: 'Get related movies',
    description:
      '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar movies.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdReleasesCountry = os
  .route({
    method: 'GET',
    path: '/movies/{id}/releases/{country}',
    tags: ['Movies'],
    summary: 'Get all movie releases',
    description:
      'Returns all releases for a movie including country, certification, release date, release type, and note. The release type can be set to `unknown`, `premiere`, `limited`, `theatrical`, `digital`, `physical`, or `tv`. The `note` might have optional info such as the film festival name for a `premiere` release or Blu-ray specs for a `physical` release. We pull this info from [TMDB](https://developers.themoviedb.org/3/movies/get-movie-release-dates).',
  })
  .input(v.object({ id: v.string(), country: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdStats = os
  .route({
    method: 'GET',
    path: '/movies/{id}/stats',
    tags: ['Movies'],
    summary: 'Get movie stats',
    description: 'Returns lots of movie stats.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdStudios = os
  .route({
    method: 'GET',
    path: '/movies/{id}/studios',
    tags: ['Movies'],
    summary: 'Get movie studios',
    description: 'Returns all studios for a movie.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdTranslationsLanguage = os
  .route({
    method: 'GET',
    path: '/movies/{id}/translations/{language}',
    tags: ['Movies'],
    summary: 'Get all movie translations',
    description:
      'Returns all translations for a movie, including language and translated values for title, tagline and overview.',
  })
  .input(v.object({ id: v.string(), language: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesIdWatching = os
  .route({
    method: 'GET',
    path: '/movies/{id}/watching',
    tags: ['Movies'],
    summary: 'Get users watching right now',
    description: '#### &#10024; Extended Info\n\nReturns all users watching this movie right now.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
