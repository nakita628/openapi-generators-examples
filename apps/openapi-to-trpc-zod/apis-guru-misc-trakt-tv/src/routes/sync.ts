import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncCollection: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncCollectionRemove: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncCollectionType: t.procedure
    .input(z.object({ type: z.enum(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistory: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistoryRemove: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncHistoryTypeId: t.procedure
    .input(
      z.object({
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        id: z.int(),
        start_at: z.string().exactOptional(),
        end_at: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncLastActivities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncPlaybackId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlaybackType: t.procedure
    .input(
      z.object({
        type: z.enum(['movies', 'episodes']),
        start_at: z.string().exactOptional(),
        end_at: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatingsRemove: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRatingsTypeRating: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendations: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsRemove: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsReorder: t.procedure
    .input(
      z
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRecommendationsTypeSort: t.procedure
    .input(
      z.object({
        type: z.enum(['movies', 'shows']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchedType: t.procedure
    .input(z.object({ type: z.enum(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlist: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistRemove: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistReorder: t.procedure
    .input(
      z
        .object({ rank: z.array(z.number()).exactOptional() })
        .meta({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchlistTypeSort: t.procedure
    .input(
      z.object({
        type: z.enum(['movies', 'shows', 'seasons', 'episodes']),
        sort: z.enum(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
