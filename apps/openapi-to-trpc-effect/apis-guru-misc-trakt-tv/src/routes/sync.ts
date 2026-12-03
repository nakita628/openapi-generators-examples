import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                audio: Schema.optionalKey(Schema.String),
                audio_channels: Schema.optionalKey(Schema.String),
                collected_at: Schema.optionalKey(Schema.String),
                hdr: Schema.optionalKey(Schema.String),
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                media_type: Schema.optionalKey(Schema.String),
                resolution: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          audio: Schema.optionalKey(Schema.String),
                          audio_channels: Schema.optionalKey(Schema.String),
                          media_type: Schema.optionalKey(Schema.String),
                          number: Schema.Number,
                          resolution: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                watched_at: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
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
                watched_at: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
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
                watched_at: Schema.optionalKey(Schema.String),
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
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          number: Schema.Number,
                          watched_at: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    number: Schema.Number,
                    watched_at: Schema.optionalKey(Schema.String),
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          ids: Schema.optionalKey(Schema.Array(Schema.Number)),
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          id: Schema.Number.check(Schema.isInt()),
          start_at: Schema.optionalKey(Schema.String),
          end_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncLastActivities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncPlaybackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncPlaybackType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'episodes']),
          start_at: Schema.optionalKey(Schema.String),
          end_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                rating: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                rated_at: Schema.optionalKey(Schema.String),
                rating: Schema.Number,
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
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
                rating: Schema.optionalKey(Schema.Number),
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
                rating: Schema.optionalKey(Schema.Number),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number, rating: Schema.Number })),
                    ),
                    number: Schema.Number,
                    rating: Schema.optionalKey(Schema.Number),
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes', 'all']),
          rating: Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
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
                notes: Schema.optionalKey(Schema.String),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          shows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.Struct({
                    imdb: Schema.optionalKey(Schema.String),
                    slug: Schema.optionalKey(Schema.String),
                    tmdb: Schema.optionalKey(Schema.Number),
                    trakt: Schema.optionalKey(Schema.Number),
                    tvdb: Schema.optionalKey(Schema.Number),
                  }),
                ),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
          jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRecommendationsTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchedType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                year: Schema.optionalKey(Schema.Number),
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                notes: Schema.optionalKey(Schema.String),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                ids: Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                  tvdb: Schema.optionalKey(Schema.Number),
                }),
                seasons: Schema.Array(
                  Schema.Struct({
                    episodes: Schema.optionalKey(
                      Schema.Array(Schema.Struct({ number: Schema.Number })),
                    ),
                    number: Schema.Number,
                  }),
                ),
                title: Schema.String,
                year: Schema.Number,
              }),
            ),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ rank: Schema.optionalKey(Schema.Array(Schema.Number)) }).annotate({
          jsonSchemaExamples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchlistTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['movies', 'shows', 'seasons', 'episodes']),
          sort: Schema.Literals(['rank', 'added', 'released', 'title']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
