import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncCollection: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            movies: v.array(
              v.object({
                audio: v.optional(v.string()),
                audio_channels: v.optional(v.string()),
                collected_at: v.optional(v.string()),
                hdr: v.optional(v.string()),
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                media_type: v.optional(v.string()),
                resolution: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(
                        v.object({
                          audio: v.optional(v.string()),
                          audio_channels: v.optional(v.string()),
                          media_type: v.optional(v.string()),
                          number: v.number(),
                          resolution: v.optional(v.string()),
                        }),
                      ),
                    ),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncCollectionRemove: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            movies: v.array(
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
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncCollectionType: t.procedure
    .input(v.object({ type: v.picklist(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistory: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
                  watched_at: v.string(),
                }),
              ),
            ),
            movies: v.array(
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
                watched_at: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                  watched_at: v.string(),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(v.object({ number: v.number(), watched_at: v.optional(v.string()) })),
                    ),
                    number: v.number(),
                    watched_at: v.optional(v.string()),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistoryRemove: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            ids: v.array(v.number()),
            movies: v.array(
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
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncHistoryTypeId: t.procedure
    .input(
      v.object({
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        id: v.pipe(v.number(), v.integer()),
        start_at: v.optional(v.string()),
        end_at: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncLastActivities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncPlaybackId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncPlaybackType: t.procedure
    .input(
      v.object({
        type: v.picklist(['movies', 'episodes']),
        start_at: v.optional(v.string()),
        end_at: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatings: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
                  rating: v.number(),
                }),
              ),
            ),
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                rated_at: v.optional(v.string()),
                rating: v.number(),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                  rating: v.number(),
                }),
              ),
            ),
            shows: v.array(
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
                rating: v.optional(v.number()),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(
                      v.array(v.object({ number: v.number(), rating: v.number() })),
                    ),
                    number: v.number(),
                    rating: v.optional(v.number()),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatingsRemove: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            movies: v.array(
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
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRatingsTypeRating: t.procedure
    .input(
      v.object({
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
  postSyncRecommendations: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                notes: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            shows: v.array(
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
                notes: v.optional(v.string()),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsRemove: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            movies: v.array(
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
            shows: v.array(
              v.partial(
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
                  title: v.string(),
                  year: v.number(),
                }),
              ),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsReorder: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ rank: v.array(v.number()) })),
        v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRecommendationsTypeSort: t.procedure
    .input(
      v.object({
        type: v.picklist(['movies', 'shows']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchedType: t.procedure
    .input(v.object({ type: v.picklist(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlist: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            movies: v.array(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                notes: v.optional(v.string()),
                title: v.optional(v.string()),
                year: v.optional(v.number()),
              }),
            ),
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                notes: v.optional(v.string()),
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistRemove: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            episodes: v.array(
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
            movies: v.array(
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
            seasons: v.array(
              v.partial(
                v.object({
                  ids: v.partial(
                    v.object({ tmdb: v.number(), trakt: v.number(), tvdb: v.number() }),
                  ),
                }),
              ),
            ),
            shows: v.array(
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
                seasons: v.array(
                  v.object({
                    episodes: v.optional(v.array(v.object({ number: v.number() }))),
                    number: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistReorder: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ rank: v.array(v.number()) })),
        v.metadata({ examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchlistTypeSort: t.procedure
    .input(
      v.object({
        type: v.picklist(['movies', 'shows', 'seasons', 'episodes']),
        sort: v.picklist(['rank', 'added', 'released', 'title']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
