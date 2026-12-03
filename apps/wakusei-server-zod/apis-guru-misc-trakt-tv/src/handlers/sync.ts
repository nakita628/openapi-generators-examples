import { os } from '@orpc/server'
import * as z from 'zod'

export const postSyncCollection = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncCollectionRemove = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncCollectionType = os
  .route({
    method: 'GET',
    path: '/sync/collection/{type}',
    tags: ['Sync'],
    summary: 'Get collection',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
    successDescription: '```\n/sync/collection/shows?extended=metadata\n```',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncHistory = os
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
                    .array(z.object({ number: z.number(), watched_at: z.string().exactOptional() }))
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncHistoryRemove = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncHistoryTypeId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncLastActivities = os
  .route({
    method: 'GET',
    path: '/sync/last_activities',
    tags: ['Sync'],
    summary: 'Get last activity',
    description:
      "#### &#128274; OAuth Required\n\nThis method is a useful first step in the syncing process. We recommended caching these dates locally, then you can compare to know exactly what data has changed recently. This can greatly optimize your syncs so you don't pull down a ton of data only to see nothing has actually changed.\n\n#### Account\n\n`settings_at` is set when the OAuth user updates any of their Trakt settings on the website. `followed_at` is set when another Trakt user follows or unfollows the OAuth user. `following_at` is set when the OAuth user follows or unfollows another Trakt user. `pending_at` is set when the OAuth user follows a private account, which requires their approval. `requested_at` is set when the OAuth user has a private account and someone requests to follow them.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSyncPlaybackId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncPlaybackType = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncRatings = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncRatingsRemove = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncRatingsTypeRating = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncRecommendations = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncRecommendationsRemove = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
                title: 'Breaking Bad',
                year: 2008,
              },
            ],
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncRecommendationsReorder = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncRecommendationsTypeSort = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncWatchedType = os
  .route({
    method: 'GET',
    path: '/sync/watched/{type}',
    tags: ['Sync'],
    summary: 'Get watched',
    description:
      "#### &#128274; OAuth Required &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
    successDescription: '```\n/sync/watched/shows?extended=noseasons\n```',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncWatchlist = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncWatchlistRemove = os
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
                ids: { imdb: 'tt0903747', slug: 'breaking-bad', tmdb: 1396, trakt: 1, tvdb: 81189 },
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncWatchlistReorder = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncWatchlistTypeSort = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
