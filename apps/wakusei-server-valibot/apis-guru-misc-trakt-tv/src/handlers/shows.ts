import { os } from '@orpc/server'
import * as v from 'valibot'

export const getShowsAnticipated = os
  .route({
    method: 'GET',
    path: '/shows/anticipated',
    tags: ['Shows'],
    summary: 'Get the most anticipated shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated shows based on the number of lists a show appears on.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsCollectedPeriod = os
  .route({
    method: 'GET',
    path: '/shows/collected/{period}',
    tags: ['Shows'],
    summary: 'Get the most collected shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsPlayedPeriod = os
  .route({
    method: 'GET',
    path: '/shows/played/{period}',
    tags: ['Shows'],
    summary: 'Get the most played shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple episodes multiple times) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsPopular = os
  .route({
    method: 'GET',
    path: '/shows/popular',
    tags: ['Shows'],
    summary: 'Get popular shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular shows. Popularity is calculated using the rating percentage and the number of ratings.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsRecommendedPeriod = os
  .route({
    method: 'GET',
    path: '/shows/recommended/{period}',
    tags: ['Shows'],
    summary: 'Get the most recommended shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsTrending = os
  .route({
    method: 'GET',
    path: '/shows/trending',
    tags: ['Shows'],
    summary: 'Get trending shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all shows being watched right now. Shows with the most users are returned first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsUpdatesIdStartDate = os
  .route({
    method: 'GET',
    path: '/shows/updates/id/{start_date}',
    tags: ['Shows'],
    summary: 'Get recently updated show Trakt IDs',
    description:
      '#### &#128196; Pagination\n\nReturns all show Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
  })
  .input(v.object({ start_date: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsUpdatesStartDate = os
  .route({
    method: 'GET',
    path: '/shows/updates/{start_date}',
    tags: ['Shows'],
    summary: 'Get recently updated shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all shows updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
  })
  .input(v.object({ start_date: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsWatchedPeriod = os
  .route({
    method: 'GET',
    path: '/shows/watched/{period}',
    tags: ['Shows'],
    summary: 'Get the most watched shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
  })
  .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsId = os
  .route({
    method: 'GET',
    path: '/shows/{id}',
    tags: ['Shows'],
    summary: 'Get a single show',
    description:
      "#### &#10024; Extended Info\n\nReturns a single shows's details. If you request extended info, the `airs` object is relative to the show's country. You can use the `day`, `time`, and `timezone` to construct your own date then convert it to whatever timezone your user is in.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `returning series` (airing right now),  `continuing` (airing right now), `in production` (airing soon), `planned` (in development), `upcoming` (in development),  `pilot`, `canceled`, or `ended`.",
    successDescription: '```\n/shows/game-of-thrones?extended=full\n```',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdAliases = os
  .route({
    method: 'GET',
    path: '/shows/{id}/aliases',
    tags: ['Shows'],
    summary: 'Get all show aliases',
    description: 'Returns all title aliases for a show.  Includes country where name is different.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdCertifications = os
  .route({
    method: 'GET',
    path: '/shows/{id}/certifications',
    tags: ['Shows'],
    summary: 'Get all show certifications',
    description: 'Returns all content certifications for a show, including the country.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdCommentsSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/comments/{sort}',
    tags: ['Shows'],
    summary: 'Get all show comments',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a show. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
  })
  .input(
    v.object({
      id: v.string(),
      sort: v.picklist([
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdLastEpisode = os
  .route({
    method: 'GET',
    path: '/shows/{id}/last_episode',
    tags: ['Shows'],
    summary: 'Get last episode',
    description:
      '#### &#10024; Extended Info\n\nReturns the most recently aired episode. If no episode is found, a `204` HTTP status code will be returned.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdListsTypeSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/lists/{type}/{sort}',
    tags: ['Shows'],
    summary: 'Get lists containing this show',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this show. By default, `personal` lists are returned sorted by the most `popular`.',
  })
  .input(
    v.object({
      id: v.string(),
      type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
      sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdNextEpisode = os
  .route({
    method: 'GET',
    path: '/shows/{id}/next_episode',
    tags: ['Shows'],
    summary: 'Get next episode',
    description:
      '#### &#10024; Extended Info\n\nReturns the next scheduled to air episode. If no episode is found, a `204` HTTP status code will be returned.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdPeople = os
  .route({
    method: 'GET',
    path: '/shows/{id}/people',
    tags: ['Shows'],
    summary: 'Get all people for a show',
    description:
      '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a show, including the `episode_count` for which they appears. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the show.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
    successDescription: '```\n/shows/game-of-thrones/people?extended=guest_stars\n```',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdProgressCollection = os
  .route({
    method: 'GET',
    path: '/shows/{id}/progress/collection',
    tags: ['Shows'],
    summary: 'Get show collection progress',
    description:
      "#### &#128274; OAuth Required\n\nReturns collection progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should collect, if there are no upcoming episodes it will be set to `null`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has collected, even if they've collected older episodes more recently. To use their last collected episode for these calculations, set the `last_activity` flag to `collected`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
  })
  .input(
    v.object({
      id: v.string(),
      hidden: v.optional(v.string()),
      specials: v.optional(v.string()),
      count_specials: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdProgressWatched = os
  .route({
    method: 'GET',
    path: '/shows/{id}/progress/watched',
    tags: ['Shows'],
    summary: 'Get show watched progress',
    description:
      "#### &#128274; OAuth Required\n\nReturns watched progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should watch, if there are no upcoming episodes it will be set to `null`. If not `null`, the `reset_at` date is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has watched, even if they've watched older episodes more recently. To use their last watched episode for these calculations, set the `last_activity` flag to `watched`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
  })
  .input(
    v.object({
      id: v.string(),
      hidden: v.optional(v.string()),
      specials: v.optional(v.string()),
      count_specials: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShowsIdProgressWatchedReset = os
  .route({
    method: 'POST',
    path: '/shows/{id}/progress/watched/reset',
    tags: ['Shows'],
    summary: 'Reset show progress',
    description:
      "#### &#128274; OAuth Required 🔥 VIP Only\n\nReset a show's progress when the user started re-watching the show. You can optionally specify the `reset_at` date to have it calculate progress from that specific date onwards.",
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShowsIdProgressWatchedReset = os
  .route({
    method: 'DELETE',
    path: '/shows/{id}/progress/watched/reset',
    tags: ['Shows'],
    summary: 'Undo reset show progress',
    description:
      '#### &#128274; OAuth Required 🔥 VIP Only\n\nUndo the reset and have watched progress use all watched history for the show.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdRatings = os
  .route({
    method: 'GET',
    path: '/shows/{id}/ratings',
    tags: ['Shows'],
    summary: 'Get show ratings',
    description: 'Returns rating (between 0 and 10) and distribution for a show.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdRelated = os
  .route({
    method: 'GET',
    path: '/shows/{id}/related',
    tags: ['Shows'],
    summary: 'Get related shows',
    description:
      '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar shows.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasons = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons',
    tags: ['Seasons'],
    summary: 'Get all seasons for a show',
    description:
      '#### &#10024; Extended Info\n\nReturns all seasons for a show including the number of episodes in each season.\n\n#### Episodes\n\nIf you add `?extended=episodes` to the URL, it will return all episodes for all seasons.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
    successDescription: '```\n/shows/game-of-thrones/seasons?extended=episodes\n```',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeason = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}',
    tags: ['Seasons'],
    summary: 'Get single season for a show',
    description:
      "#### &#10024; Extended Info\n\nReturns all episodes for a specific season of a show.\n\n#### Translations\n\nIf you'd like to included translated episode titles and overviews in the response, include the `translations` parameter in the URL. Include all languages by setting the parameter to `all` or use a specific 2 digit country language code to further limit it.\n\n**Note:** This returns a lot of data, so please only use this parameter if you actually need it!",
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      translations: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonCommentsSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/comments/{sort}',
    tags: ['Seasons'],
    summary: 'Get all season comments',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a season. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist([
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisode = os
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
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/comments/{sort}',
    tags: ['Episodes'],
    summary: 'Get all episode comments',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for an episode. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/lists/{type}/{sort}',
    tags: ['Episodes'],
    summary: 'Get lists containing this episode',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this episode. By default, `personal` lists are returned sorted by the most `popular`.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['all', 'personal', 'official', 'watchlists']),
      sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodePeople = os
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
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeRatings = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/ratings',
    tags: ['Episodes'],
    summary: 'Get episode ratings',
    description: 'Returns rating (between 0 and 10) and distribution for an episode.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeStats = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/stats',
    tags: ['Episodes'],
    summary: 'Get episode stats',
    description: 'Returns lots of episode stats.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/translations/{language}',
    tags: ['Episodes'],
    summary: 'Get all episode translations',
    description:
      'Returns all translations for an episode, including language and translated values for title and overview.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      language: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonEpisodesEpisodeWatching = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/episodes/{episode}/watching',
    tags: ['Episodes'],
    summary: 'Get users watching right now',
    description:
      '#### &#10024; Extended Info\n\nReturns all users watching this episode right now.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonListsTypeSort = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/lists/{type}/{sort}',
    tags: ['Seasons'],
    summary: 'Get lists containing this season',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this season. By default, `personal` lists are returned sorted by the most `popular`.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist(['all', 'personal', 'official', 'watchlists']),
      sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonPeople = os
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
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonRatings = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/ratings',
    tags: ['Seasons'],
    summary: 'Get season ratings',
    description: 'Returns rating (between 0 and 10) and distribution for a season.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonStats = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/stats',
    tags: ['Seasons'],
    summary: 'Get season stats',
    description: 'Returns lots of season stats.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonTranslationsLanguage = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/translations/{language}',
    tags: ['Seasons'],
    summary: 'Get all season translations',
    description:
      'Returns all translations for an season, including language and translated values for title and overview.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      language: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdSeasonsSeasonWatching = os
  .route({
    method: 'GET',
    path: '/shows/{id}/seasons/{season}/watching',
    tags: ['Seasons'],
    summary: 'Get users watching right now',
    description: '#### &#10024; Extended Info\n\nReturns all users watching this season right now.',
  })
  .input(
    v.object({
      id: v.string(),
      season: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdStats = os
  .route({
    method: 'GET',
    path: '/shows/{id}/stats',
    tags: ['Shows'],
    summary: 'Get show stats',
    description: 'Returns lots of show stats.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdStudios = os
  .route({
    method: 'GET',
    path: '/shows/{id}/studios',
    tags: ['Shows'],
    summary: 'Get show studios',
    description: 'Returns all studios for a show.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdTranslationsLanguage = os
  .route({
    method: 'GET',
    path: '/shows/{id}/translations/{language}',
    tags: ['Shows'],
    summary: 'Get all show translations',
    description:
      'Returns all translations for a show, including language and translated values for title and overview.',
  })
  .input(v.object({ id: v.string(), language: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdWatching = os
  .route({
    method: 'GET',
    path: '/shows/{id}/watching',
    tags: ['Shows'],
    summary: 'Get users watching right now',
    description: '#### &#10024; Extended Info\n\nReturns all users watching this show right now.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
