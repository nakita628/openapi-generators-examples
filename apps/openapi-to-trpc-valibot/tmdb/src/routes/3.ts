import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const _3Router = t.router({
  get3Authentication: t.procedure
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        avatar: v.optional(
          v.partial(
            v.object({
              gravatar: v.partial(
                v.object({
                  hash: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['c9e9fc152ee756a900db85757c29815d'] }),
                  ),
                }),
              ),
              tmdb: v.partial(
                v.object({
                  avatar_path: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['/xy44UvpbTgzs9kWmp4C3fEaCl5h.png'] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [548] })),
        iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CA'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Travis Bell'] }))),
        include_adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['travisbell'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdFavorite: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        session_id: v.optional(v.string()),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdWatchlist: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        session_id: v.optional(v.string()),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteMovies: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/se5Hxz7PArQZOG3Nx2bpfOhLhtV.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9806] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Incredibles'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Bob Parr has given up his superhero days to log in time as an insurance adjuster and raise his three children with his formerly heroic wife in suburbia. But when he receives a mysterious assignment, it's time to get back into costume.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [71.477] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2004-10-27'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Incredibles'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.702] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [16162] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [4] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [80] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteTv: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1396] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [292.904] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2008-01-20'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.878] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [11548] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [4] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [68] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdLists: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              description: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              favorite_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [120174] }),
              ),
              item_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              list_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Alpha Sort'] }))),
              poster_path: v.optional(v.any()),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [25] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedMovies: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [12] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [120] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['The Lord of the Rings: The Fellowship of the Ring'] }),
                ),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator. Along the way, a fellowship is formed to protect the ringbearer and make sure that the ring arrives at its final destination: Mt. Doom, the only place where it can be destroyed.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [84.737] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2001-12-18'] })),
              ),
              title: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['The Lord of the Rings: The Fellowship of the Ring'] }),
                ),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.396] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22579] }),
              ),
              rating: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [8] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [47] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [940] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTv: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/2yZXtM2Kky1Sy0kachbDlwybl3y.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10765] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1705] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fringe'] }))),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'FBI Special Agent Olivia Dunham, brilliant but formerly institutionalized scientist Walter Bishop and his scheming, reluctant son Peter uncover a deadly mystery involving a series of unbelievable events and realize they may be a part of a larger, more disturbing pattern that blurs the line between science fiction and technology.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [151.906] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/sY9hg5dLJ93RJOyKEiu1nAtBRND.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2008-09-09'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fringe'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.109] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2050] }),
              ),
              rating: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [15] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [290] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTvEpisodes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2013-10-17'] }))),
              episode_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [64782] }),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Workplace Proximity'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Amy starts working at Caltech which causes friction with Sheldon. Howard agrees with Sheldon who mentions this to Bernadette causing a big fight for the Wolowitzes.',
                    ],
                  }),
                ),
              ),
              production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['4X5305'] }))),
              runtime: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22] }),
              ),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [7] }),
              ),
              show_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1418] }),
              ),
              still_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/k8atjbd5gAsntuhbPnFpvnvo0qn.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.242] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [31] }),
              ),
              rating: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [8] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [10] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [186] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistMovies: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/rgNzvSagnlc32TuMEBa529QFIig.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [878] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [76726] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Chronicle'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Three high school students make an incredible discovery, leading to their developing uncanny powers beyond their understanding. As they learn to control their abilities and use them to their advantage, their lives start to spin out of control, and their darker sides begin to take over.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [37.148] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/xENglsVIIWEEhhB5lgpy33tGcKI.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2012-02-01'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Chronicle'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.822] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [4741] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [34] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [677] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistTv: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        session_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/7phlGHRupo38EnuwmkAHdNUqov3.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [35] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [58932] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Crazy Ones'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "The Crazy Ones is an American situation comedy series created by David E. Kelley that stars Robin Williams and Sarah Michelle Gellar. The single-camera project premiered on CBS on September 26, 2013, as part of the 2013–14 American television season as a Thursday night 9 pm entry. Bill D'Elia, Dean Lorey, Jason Winer, John Montgomery and Mark Teitelbaum serve as executive producers for 20th Century Fox Television.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.939] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/s2e7hTrdmNUaJDf0yDP5b4AHvrD.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2013-09-26'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Crazy Ones'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.176] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [94] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [17] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [325] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationGuestSessionNew: t.procedure
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        guest_session_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1ce82ec1223641636ad4a60b07de3581'] })),
        ),
        expires_at: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2016-08-27 16:26:40 UTC'] })),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationTokenNew: t.procedure
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        expires_at: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2016-08-26 17:04:39 UTC'] })),
        ),
        request_token: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['ff5c7eeb5a8870efe3cd7fc5c282cffd26800ecd'] }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionNew: t.procedure
    .input(v.object({ RAW_BODY: v.string() }))
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        session_id: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['79191836ddaa0da3df76a5ffef6f07ad6ab0c641'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionConvert4: t.procedure
    .input(v.object({ RAW_BODY: v.string() }))
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        session_id: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2629f70fb498edc263a0adb99118ac41f0053e8c'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationTokenValidateWithLogin: t.procedure
    .input(v.object({ RAW_BODY: v.string() }))
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        expires_at: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-07-24 04:10:26 UTC'] })),
        ),
        request_token: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['1531f1a558c8357ce8990cf887ff196e8f5402ec'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3AuthenticationSession: t.procedure
    .input(v.object({ RAW_BODY: v.string() }))
    .output(
      v.object({
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationMovieList: t.procedure
    .output(
      v.partial(
        v.object({
          certifications: v.partial(
            v.object({
              AU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['E'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Exempt from classification. Films that are exempt from classification must not contain contentious material (i.e. material that would ordinarily be rated M or higher).',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              BG: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['D'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Prohibited for persons under 16.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                }),
              ),
              BR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['14'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Not recommended for minors under fourteen. More violent material, stronger sex references and/or nudity.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                }),
              ),
              CA: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All ages.'] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                }),
              ),
              'CA-QC': v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              DE: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Children 12 or older admitted, children between 6 and 11 only when accompanied by parent or a legal guardian.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
              DK: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              ES: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['General admission.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              FI: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['K-16'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Over 16 years.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                }),
              ),
              FR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TP'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Valid for all audiences.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              GB: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['15'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Only those over 15 years are admitted. Nobody younger than 15 can rent or buy a 15-rated VHS, DVD, Blu-ray Disc, UMD or game, or watch a film in the cinema with this rating. Films under this category can contain adult themes, hard drugs, frequent strong language and limited use of very strong language, strong violence and strong sex references, and nudity without graphic detail. Sexual activity may be portrayed but without any strong detail. Sexual violence may be shown if discreet and justified by context.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                }),
              ),
              HU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['6'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Not recommended below age of 6.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                }),
              ),
              IN: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Unrestricted Public Exhibition throughout India, suitable for all age groups. Films under this category should not upset children over 4. Such films may contain educational, social or family-oriented themes. Films under this category may also contain fantasy violence and/or mild bad language.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              IT: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              LT: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              MY: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              NL: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AL'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All ages.'] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              NO: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['6'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          '6 years (no restriction for children accompanied by an adult).',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                }),
              ),
              NZ: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Suitable for general audiences.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              PH: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              PT: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Públicos'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'For all the public (especially designed for children under 3 years of age).',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              RU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['6+'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['(For children above 6) – Unsuitable for children under 6.'],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                }),
              ),
              SE: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['11'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Children over the age of 7, who are accompanied by an adult, are admitted to films that have been passed for children from the age of 11.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
              US: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['R'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Under 17 requires accompanying parent or adult guardian 21 or older. The parent/guardian is required to stay with the child under 17 through the entire movie, even if the parent gives the child/teenager permission to see the film alone. These films may contain strong profanity, graphic sexuality, nudity, strong violence, horror, gore, and strong drug use. A movie rated R for profanity often has more severe or frequent language than the PG-13 rating would permit. An R-rated movie may have more blood, gore, drug use, nudity, or graphic sexuality than a PG-13 movie would admit.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                }),
              ),
              KR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Film suitable for all ages.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              SK: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['General audience.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              TH: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Educational.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              MX: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AA'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Informative-only rating: Understandable for children under 7 years.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              ID: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SU'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All ages.'] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              TR: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Genel İzleyici Kitlesi'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['General audience.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              AR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ATP'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['For all public.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              GR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['K'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No restrictions.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              TW: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0+'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Viewing is permitted for audiences of all ages.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              ZA: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Suitable for all.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              SG: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Suitable for all ages.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              IE: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Suitable for children of school going age (note: children can be enrolled in school from the age of 4).',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              PR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              JP: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['General, suitable for all ages.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              VI: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['All ages admitted.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              CH: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              IL: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              HK: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['I'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              MO: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              LV: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              LU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EA'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationTvList: t.procedure
    .output(
      v.partial(
        v.object({
          certifications: v.partial(
            v.object({
              AU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Programming is intended for younger children 2–11; commercial stations must show at least 30 minutes of P-rated content each weekday and weekends at all times. No advertisements may be shown during P-rated programs.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              BR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['14'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Content suitable for viewers over the age of 14.'],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
              CA: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Exempt'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Shows which are exempt from ratings (such as news and sports programming) will not display an on-screen rating at all.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              'CA-QC': v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['18+'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Only to be viewed by adults and may contain extreme violence and graphic sexual content. It is mostly used for 18+ movies and pornography.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                }),
              ),
              DE: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Can be aired at any time.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              ES: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              FR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              GB: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'The U symbol stands for Universal. A U film should be suitable for audiences aged four years and over.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              HU: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Unrated'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Without age restriction.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              KR: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Exempt'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'This rating is only for knowledge based game shows; lifestyle shows; documentary shows; news; current topic discussion shows; education/culture shows; sports that excludes MMA or other violent sports; and other programs that Korea Communications Standards Commission recognizes.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              LT: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['S'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Intended for adult viewers from the age of 18 (corresponding to the age-appropriate index N-18) and broadcast between 23 (11pm) and 6 (6am) hours; Limited to minors and intended for adult audiences.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
              NL: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              PH: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              PT: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12AP'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Acompanhamento Parental (may not be suitable for children under 12, parental guidance advised).',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                }),
              ),
              RU: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['16+'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Only teens the age of 16 or older can watch.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                }),
              ),
              SK: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['No rating information.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              TH: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ส'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Sor - Educational movies which the public should be encouraged to see.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              US: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['TV-MA'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'This program is specifically designed to be viewed by adults and therefore may be unsuitable for children under 17.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                }),
              ),
              IT: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['All ages admitted.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              FI: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['S'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Allowed at all times.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              MY: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['No age limit. Can be broadcast anytime.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              NZ: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Approved for general viewing.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              NO: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Allowed at all times.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              BG: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Unrated'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Can be viewed for each age.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              MX: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AA'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Aimed at children (can be broadcast anytime).'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              IN: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Viewable for all ages.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              DK: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Suitable for a general audience.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              SE: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Btl'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              ID: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SU'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Suitable for general audiences over the age of 2 years.'],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              TR: v.array(
                v.object({
                  certification: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Genel İzleyici'] })),
                  ),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['General audience. Suitable for all ages.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              AR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ATP'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Suitable for all audiences.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              PL: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Positive or neutral view of the world, little to no violence, non-sexual love, and no sexual content.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              MA: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['All audiences.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              GR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['K'] }))),
                  meaning: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Suitable for all ages.'] })),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              IL: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['E'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Exempt from classification. This rating is usually applied to live broadcasts.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              TW: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0+'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Suitable for watching by general audiences.'] }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              ZA: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['All'] }))),
                  meaning: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'This is a programme/film that does not contain any obscenity, and is suitable for family viewing. A logo must be displayed in the corner of the screen for 30 seconds after each commercial break.',
                        ],
                      }),
                    ),
                  ),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              SG: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              PR: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              VI: v.array(
                v.object({
                  certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NR'] }))),
                  meaning: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  order: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieChanges: t.procedure
    .input(
      v.object({
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1120293] }),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
            }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [3] })),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [57] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [5700] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonChanges: t.procedure
    .input(
      v.object({
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [4037513] }),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
            }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [53] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [5292] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvChanges: t.procedure
    .input(
      v.object({
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [225591] }),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
            }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [18] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1763] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [10] })),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Star Wars Collection'] }))),
        original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        original_name: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Star Wars Collection'] })),
        ),
        overview: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'An epic space-opera theatrical film series, which depicts the adventures of various characters "a long time ago in a galaxy far, far away…."',
              ],
            }),
          ),
        ),
        poster_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/22dj38IckjzEEUZwN1tPU5VJ1qq.jpg'] })),
        ),
        backdrop_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/4z9ijhgEthfRHShoOvMaBlpciXS.jpg'] })),
        ),
        parts: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [11] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [12] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [15.8557] })),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1977-05-25'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.205] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [21522] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdImages: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        include_image_language: v.optional(v.string()),
        language: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [10] })),
        backdrops: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.778] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1080] }),
              ),
              iso_639_1: v.optional(v.any()),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/d8duYyyC9J5T825Hg7grmaabfxQ.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.464] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [30] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1920] }),
              ),
            }),
          ),
        ),
        posters: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.667] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3000] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/r8Ph5MYXL04Qzu4QBbq2KjqwtkQ.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.516] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [14] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2000] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdTranslations: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [10] })),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['AE'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ar'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['العربية'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Arabic'] })),
                data: v.partial(
                  v.object({
                    title: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    overview: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    homepage: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyId: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        description: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        headquarters: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['San Francisco, California'] })),
        ),
        homepage: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://www.lucasfilm.com'] })),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        logo_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'] })),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Lucasfilm Ltd.'] }))),
        origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        parent_company: v.optional(v.any()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdAlternativeNames: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.metadata({ examples: ['루카스필름'] })),
                type: v.pipe(v.string(), v.metadata({ examples: [''] })),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdImages: t.procedure
    .input(
      v.object({
        company_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        logos: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(
                v.optional(v.number(), 0),
                v.metadata({ examples: [2.97979797979798] }),
              ),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'] })),
              ),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [99] }),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5aa080d6c3a3683fea00011e'] })),
              ),
              file_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['.svg'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.384] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [295] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3Configuration: t.procedure
    .output(
      v.partial(
        v.object({
          images: v.partial(
            v.object({
              base_url: v.pipe(
                v.string(),
                v.metadata({ examples: ['http://image.tmdb.org/t/p/'] }),
              ),
              secure_base_url: v.pipe(
                v.string(),
                v.metadata({ examples: ['https://image.tmdb.org/t/p/'] }),
              ),
              backdrop_sizes: v.array(v.pipe(v.string(), v.metadata({ examples: ['w300'] }))),
              logo_sizes: v.array(v.pipe(v.string(), v.metadata({ examples: ['w45'] }))),
              poster_sizes: v.array(v.pipe(v.string(), v.metadata({ examples: ['w92'] }))),
              profile_sizes: v.array(v.pipe(v.string(), v.metadata({ examples: ['w45'] }))),
              still_sizes: v.array(v.pipe(v.string(), v.metadata({ examples: ['w92'] }))),
            }),
          ),
          change_keys: v.array(v.pipe(v.string(), v.metadata({ examples: ['adult'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationCountries: t.procedure
    .input(v.object({ language: v.optional(v.string(), 'en-US') }))
    .output(
      v.array(
        v.partial(
          v.object({
            iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['AD'] })),
            english_name: v.pipe(v.string(), v.metadata({ examples: ['Andorra'] })),
            native_name: v.pipe(v.string(), v.metadata({ examples: ['Andorra'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationJobs: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            department: v.pipe(v.string(), v.metadata({ examples: ['Production'] })),
            jobs: v.array(v.pipe(v.string(), v.metadata({ examples: ['Casting'] }))),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationLanguages: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['bi'] })),
            english_name: v.pipe(v.string(), v.metadata({ examples: ['Bislama'] })),
            name: v.pipe(v.string(), v.metadata({ examples: [''] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationPrimaryTranslations: t.procedure
    .output(v.array(v.pipe(v.string(), v.metadata({ examples: ['af-ZA'] }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationTimezones: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['AD'] })),
            zones: v.array(v.pipe(v.string(), v.metadata({ examples: ['Europe/Andorra'] }))),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CreditCreditId: t.procedure
    .input(v.object({ credit_id: v.string(), language: v.optional(v.string(), 'en-US') }))
    .output(
      v.partial(
        v.object({
          credit_type: v.pipe(v.string(), v.metadata({ examples: ['cast'] })),
          department: v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
          job: v.pipe(v.string(), v.metadata({ examples: ['Actor'] })),
          media: v.object({
            adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
            backdrop_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg'] })),
            ),
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [100088] }),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Last of Us'] }))),
            original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
            original_name: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['The Last of Us'] })),
            ),
            overview: v.optional(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'Zwanzig Jahre nachdem die moderne Zivilisation zerstört wurde. – Joel, ein abgehärteter Überlebender, wird angeheuert, um Ellie, ein 14-jähriges Mädchen, aus einer bedrückenden Quarantänezone zu schmuggeln. Was als kleiner Job beginnt, wird bald zu einer brutalen, herzzerreißenden Reise, bei der die beiden die USA durchqueren müssen und aufeinander angewiesen sind, um zu überleben.',
                  ],
                }),
              ),
            ),
            poster_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/igwIPNClQpGVzb61QlGqcpT5zUy.jpg'] })),
            ),
            media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tv'] }))),
            genre_ids: v.optional(
              v.array(
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 0),
                  v.metadata({ examples: [18] }),
                ),
              ),
            ),
            popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [898.378] })),
            first_air_date: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['2023-01-15'] })),
            ),
            vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.749] })),
            vote_count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [3341] }),
            ),
            origin_country: v.optional(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            ),
            character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Joel Miller'] }))),
            episodes: v.optional(v.array(v.any())),
            seasons: v.optional(
              v.array(
                v.object({
                  air_date: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['2023-01-15'] })),
                  ),
                  episode_count: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9] }),
                  ),
                  id: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [144593] }),
                  ),
                  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Staffel 1'] }))),
                  overview: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Die 1. Staffel der Endzeit-Horrorserie The Last of Us feierte ihre Premiere am 15. Januar 2023 bei HBO. In Staffel 1 beginnt für den Überlebenden Joel und das Mädchen Ellie eine Reise durch das postapokalyptische Amerika, in dem Plünderer und mutierte Wesen ihnen nach dem Leben trachten.',
                        ],
                      }),
                    ),
                  ),
                  poster_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/aUQKIpZZ31KWbpdHMCmaV76u78T.jpg'] }),
                    ),
                  ),
                  season_number: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  show_id: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [100088] }),
                  ),
                }),
              ),
            ),
          }),
          media_type: v.pipe(v.string(), v.metadata({ examples: ['tv'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['6024a814c0ae36003d59cc3c'] })),
          person: v.object({
            adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [1253360] }),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Pedro Pascal'] }))),
            original_name: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['Pedro Pascal'] })),
            ),
            media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['person'] }))),
            popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [106.095] })),
            gender: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [2] }),
            ),
            known_for_department: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
            ),
            profile_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/dBOrm29cr7NUrjiDQMTtrTyDpfy.jpg'] })),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3DiscoverMovie: t.procedure
    .input(
      v.object({
        certification: v.optional(v.string()),
        'certification.gte': v.optional(v.string()),
        'certification.lte': v.optional(v.string()),
        certification_country: v.optional(v.string()),
        include_adult: v.optional(v.boolean(), false),
        include_video: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        primary_release_year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'primary_release_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'primary_release_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        region: v.optional(v.string()),
        'release_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'release_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_by: v.optional(
          v.picklist([
            'original_title.asc',
            'original_title.desc',
            'popularity.asc',
            'popularity.desc',
            'revenue.asc',
            'revenue.desc',
            'primary_release_date.asc',
            'title.asc',
            'title.desc',
            'primary_release_date.desc',
            'vote_average.asc',
            'vote_average.desc',
            'vote_count.asc',
            'vote_count.desc',
          ]),
          'popularity.desc',
        ),
        'vote_average.gte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_average.lte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_count.gte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_count.lte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        watch_region: v.optional(v.string()),
        with_cast: v.optional(v.string()),
        with_companies: v.optional(v.string()),
        with_crew: v.optional(v.string()),
        with_genres: v.optional(v.string()),
        with_keywords: v.optional(v.string()),
        with_origin_country: v.optional(v.string()),
        with_original_language: v.optional(v.string()),
        with_people: v.optional(v.string()),
        with_release_type: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'with_runtime.gte': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'with_runtime.lte': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        with_watch_monetization_types: v.optional(v.string()),
        with_watch_providers: v.optional(v.string()),
        without_companies: v.optional(v.string()),
        without_genres: v.optional(v.string()),
        without_keywords: v.optional(v.string()),
        without_watch_providers: v.optional(v.string()),
        year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [640146] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [9272.643] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-02-15'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.5] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1856] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [38020] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [760385] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3DiscoverTv: t.procedure
    .input(
      v.object({
        'air_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'air_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_air_date_year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'first_air_date.gte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        'first_air_date.lte': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include_adult: v.optional(v.boolean(), false),
        include_null_first_air_dates: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        screened_theatrically: v.optional(v.boolean()),
        sort_by: v.optional(
          v.picklist([
            'first_air_date.asc',
            'first_air_date.desc',
            'name.asc',
            'name.desc',
            'original_name.asc',
            'original_name.desc',
            'popularity.asc',
            'popularity.desc',
            'vote_average.asc',
            'vote_average.desc',
            'vote_count.asc',
            'vote_count.desc',
          ]),
          'popularity.desc',
        ),
        timezone: v.optional(v.string()),
        'vote_average.gte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_average.lte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_count.gte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        'vote_count.lte': v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        watch_region: v.optional(v.string()),
        with_companies: v.optional(v.string()),
        with_genres: v.optional(v.string()),
        with_keywords: v.optional(v.string()),
        with_networks: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        with_origin_country: v.optional(v.string()),
        with_original_language: v.optional(v.string()),
        'with_runtime.gte': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'with_runtime.lte': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        with_status: v.optional(v.string()),
        with_watch_monetization_types: v.optional(v.string()),
        with_watch_providers: v.optional(v.string()),
        without_companies: v.optional(v.string()),
        without_genres: v.optional(v.string()),
        without_keywords: v.optional(v.string()),
        without_watch_providers: v.optional(v.string()),
        with_type: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-01-23'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9648] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [202250] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] }))),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['PH'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tl'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [2684.061] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ujlkQtHAVShWyWTloGU2Vh5Jbo9.jpg'] })),
              ),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [7414] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [148265] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3FindExternalId: t.procedure
    .input(
      v.object({
        external_id: v.string(),
        external_source: v.picklist([
          'imdb_id',
          'facebook_id',
          'instagram_id',
          'tvdb_id',
          'tiktok_id',
          'twitter_id',
          'wikidata_id',
          'youtube_id',
        ]),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.partial(
        v.object({
          movie_results: v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [934433] }),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [27] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [853.917] })),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-03-08'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.388] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [708] }),
              ),
            }),
          ),
          person_results: v.array(v.any()),
          tv_results: v.array(v.any()),
          tv_episode_results: v.array(v.any()),
          tv_season_results: v.array(v.any()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreMovieList: t.procedure
    .input(v.object({ language: v.optional(v.string(), 'en') }))
    .output(
      v.partial(
        v.object({
          genres: v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [28] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Action'] }))),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreTvList: t.procedure
    .input(v.object({ language: v.optional(v.string(), 'en') }))
    .output(
      v.partial(
        v.object({
          genres: v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [10759] }),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Action & Adventure'] })),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedMovies: t.procedure
    .input(
      v.object({
        guest_session_id: v.string(),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ikR2qy9xJCHX7M8i5rcvuNfdYXs.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [16] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dancer in the Dark'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Selma, a Czech immigrant on the verge of blindness, struggles to make ends meet for herself and her son, who has inherited the same genetic disorder and will suffer the same fate without an expensive operation. When life gets too difficult, Selma learns to cope through her love of musicals, escaping life's troubles - even if just for a moment - by dreaming up little numbers to the rhythmic beats of her surroundings.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [14.684] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/8Wdd3fQfbbQeoSfWpHrDfaFNhBU.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2000-06-30'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dancer in the Dark'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.885] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1549] }),
              ),
              rating: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.5] })),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTv: t.procedure
    .input(
      v.object({
        guest_session_id: v.string(),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10765] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1399] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Game of Thrones'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [404.299] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Game of Thrones'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.436] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [21025] }),
              ),
              rating: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.5] })),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTvEpisodes: t.procedure
    .input(
      v.object({
        guest_session_id: v.string(),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_by: v.optional(v.picklist(['created_at.asc', 'created_at.desc']), 'created_at.asc'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] }))),
              episode_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [63056] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Winter Is Coming'] }))),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                    ],
                  }),
                ),
              ),
              production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['101'] }))),
              runtime: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [62] }),
              ),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              show_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1399] }),
              ),
              still_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.843] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [286] }),
              ),
              rating: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.5] })),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordId: t.procedure
    .input(
      v.object({
        keyword_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1701] }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hero'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordIdMovies: t.procedure
    .input(
      v.object({
        keyword_id: v.string(),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1701] }),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3CxUndGhUcZdt1Zggjdb2HkLLQX.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [640146] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Das Superhelden-Duo Scott Lang und Hope Van Dyne erkundet zusammen mit Hopes Eltern Hank Pym und Janet Van Dyne das Quantenreich, interagiert mit seltsamen neuen Kreaturen und begibt sich auf ein Abenteuer, das sie über die Grenzen dessen hinaustreiben wird, was sie für möglich gehalten haben.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [9200.005] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/nA5otwVxAfpBP4PVgeuBk3qHcLY.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-02-15'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.5] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2079] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [11] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [211] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdAddItem: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.string(),
        RAW_BODY: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [12] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was updated successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListIdItemStatus: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        movie_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        item_present: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdClear: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.string(),
        confirm: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [12] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was updated successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3List: t.procedure
    .input(v.object({ session_id: v.string(), RAW_BODY: v.string() }))
    .output(
      v.object({
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was created successfully.'] }),
          ),
        ),
        success: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        list_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [5861] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListId: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        created_by: v.optional(v.pipe(v.string(), v.metadata({ examples: ['travisbell'] }))),
        description: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'The idea behind this list is to collect the live action comic book movies from within the Marvel franchise.',
              ],
            }),
          ),
        ),
        favorite_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        items: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [634649] }),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Spider-Man: No Way Home'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Peter Parker ist demaskiert und kann sein normales Leben nicht mehr von den hohen Einsätzen als Superheld trennen. Als er Doctor Strange um Hilfe bittet, wird die Lage noch gefährlicher und er muss entdecken, was es wirklich bedeutet, Spider-Man zu sein.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [398.217] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/iNKf4D0AzOj9GLq8ZyG3WZaqibL.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2021-12-15'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Spider-Man: No Way Home'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [8] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [17267] }),
              ),
            }),
          ),
        ),
        item_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [59] }),
        ),
        iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Marvel Universe'] }))),
        poster_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/coJVIUEOToAEGViuhclM7pXC75R.jpg'] })),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3ListListId: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [12] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was updated successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdRemoveItem: t.procedure
    .input(
      v.object({
        list_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.string(),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [13] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was deleted successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieNowPlaying: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        dates: v.optional(
          v.partial(
            v.object({
              maximum: v.pipe(v.string(), v.metadata({ examples: ['2023-05-03'] })),
              minimum: v.pipe(v.string(), v.metadata({ examples: ['2023-03-16'] })),
            }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/iJQIbOPm81fPEGKt5BPuZmfnA54.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [16] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [502356] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Super Mario Bros. Movie'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6572.614] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-04-05'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Super Mario Bros. Movie'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.5] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1456] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [87] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1734] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MoviePopular: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/gMJngTNfaqCSCqGD4y8lVMZXKDn.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [640146] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8567.865] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-02-15'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ant-Man and the Wasp: Quantumania'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.5] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1886] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [38029] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [760569] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieTopRated: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tmU7GeKVybMWFButWEGl2M4GeiP.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [238] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Godfather'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [100.932] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3bhkrj58Vtu7enYsRolD1fZdja1.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1972-03-14'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Godfather'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.7] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [17806] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [552] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [11032] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieUpcoming: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        dates: v.optional(
          v.partial(
            v.object({
              maximum: v.pipe(v.string(), v.metadata({ examples: ['2023-05-23'] })),
              minimum: v.pipe(v.string(), v.metadata({ examples: ['2023-05-04'] })),
            }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/7bWxAsNPv9CXHOhZbJVlj2KxgfP.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [27] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [713704] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Evil Dead Rise'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Two sisters find an ancient vinyl that gives birth to bloodthirsty demons that run amok in a Los Angeles apartment building and thrusts them into a primal battle for survival as they face the most nightmarish version of family imaginable.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1696.367] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-04-12'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Evil Dead Rise'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [7] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [207] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [19] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [369] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieId: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        append_to_response: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        backdrop_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'] })),
        ),
        belongs_to_collection: v.optional(
          v.object({
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [10] }),
            ),
            name: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['Star Wars Collection'] })),
            ),
            poster_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/pWVLFh4OuejTpUaDQbB1C4zoS2p.jpg'] })),
            ),
            backdrop_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/iY2ujEY2m68OTTlPFTiHub9joHS.jpg'] })),
            ),
          }),
        ),
        budget: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [11000000] }),
        ),
        genres: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [12] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Adventure'] }))),
            }),
          ),
        ),
        homepage: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['http://www.starwars.com/films/star-wars-episode-iv-a-new-hope'],
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [11] })),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tt0076759'] }))),
        origin_country: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] })))),
        original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        original_title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] }))),
        overview: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
              ],
            }),
          ),
        ),
        popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [20.6912] })),
        poster_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })),
        ),
        production_companies: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tlVSws0RvvtPBwViUyOFAO0vcQS.png'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Lucasfilm Ltd.'] }))),
              origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            }),
          ),
        ),
        production_countries: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['United States of America'] })),
              }),
            ),
          ),
        ),
        release_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1977-05-25'] }))),
        revenue: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [775398007] }),
        ),
        runtime: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [121] }),
        ),
        spoken_languages: v.optional(
          v.array(
            v.partial(
              v.object({
                english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
              }),
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Released'] }))),
        tagline: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['A long time ago in a galaxy far, far away...'] }),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] }))),
        video: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.2] })),
        vote_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [22061] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAccountStates: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.optional(v.string()),
        guest_session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        favorite: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        rated: v.optional(
          v.object({
            value: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [9] }),
            ),
          }),
        ),
        watchlist: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAlternativeTitles: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        country: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        titles: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['RS'] })),
                title: v.pipe(v.string(), v.metadata({ examples: ['Borilački klub'] })),
                type: v.pipe(v.string(), v.metadata({ examples: [''] })),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdChanges: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['images'] })),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['643197b96dea3a00d4377270'] }),
                      ),
                      action: v.pipe(v.string(), v.metadata({ examples: ['added'] })),
                      time: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['2023-04-08 16:35:05 UTC'] }),
                      ),
                      iso_639_1: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      iso_3166_1: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      value: v.partial(
                        v.object({
                          poster: v.partial(
                            v.object({
                              file_path: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['/s9ZrHprviFCx3azfWNBtt1LPSnL.jpg'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdCredits: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [819] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Edward Norton'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Edward Norton'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [26.99] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg'] })),
              ),
              cast_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [4] }),
              ),
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Narrator'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['52fe4250c3a36847f80149f3'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [376] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Production'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Arnon Milchan'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Arnon Milchan'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [2.931] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/b2hBExX4NnczNAnLuTBF4kmNhZm.jpg'] })),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['55731b8192514111610027d7'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Production'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Executive Producer'] }))),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdExternalIds: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tt0137523'] }))),
        wikidata_id: v.optional(v.any()),
        facebook_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FightClub'] }))),
        instagram_id: v.optional(v.any()),
        twitter_id: v.optional(v.any()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdImages: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_image_language: v.optional(v.string()),
        language: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        backdrops: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.778] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [800] }),
              ),
              iso_639_1: v.optional(v.any()),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.622] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [20] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1422] }),
              ),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        logos: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.203] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [79] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['he'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.312] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [411] }),
              ),
            }),
          ),
        ),
        posters: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.667] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [900] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pt'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.258] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [6] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [600] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdKeywords: t.procedure
    .input(v.object({ movie_id: v.string() }))
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        keywords: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [818] }),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['based on novel or book'] })),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieLatest: t.procedure
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        backdrop_path: v.optional(v.any()),
        belongs_to_collection: v.optional(v.any()),
        budget: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        genres: v.optional(v.array(v.any())),
        homepage: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1119232] }),
        ),
        imdb_id: v.optional(v.any()),
        original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['fr'] }))),
        original_title: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['König Charles III'] })),
        ),
        overview: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        popularity: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        poster_path: v.optional(v.any()),
        production_companies: v.optional(v.array(v.any())),
        production_countries: v.optional(v.array(v.any())),
        release_date: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        revenue: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        runtime: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        spoken_languages: v.optional(v.array(v.any())),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Released'] }))),
        tagline: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['König Charles III'] }))),
        video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        vote_average: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        vote_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdLists: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              description: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Movies I own'] })),
              ),
              favorite_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [8248696] }),
              ),
              item_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [409] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              list_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Movies'] }))),
              poster_path: v.optional(v.any()),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [122] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2422] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdRecommendations: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(v.partial(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdReleaseDates: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['BG'] })),
                release_dates: v.array(
                  v.object({
                    certification: v.optional(v.pipe(v.string(), v.metadata({ examples: ['c'] }))),
                    descriptors: v.optional(v.array(v.any())),
                    iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                    note: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                    release_date: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['2012-08-28T00:00:00.000Z'] })),
                    ),
                    type: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [3] }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdReviews: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                author: v.pipe(v.string(), v.metadata({ examples: ['Goddard'] })),
                author_details: v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    username: v.pipe(v.string(), v.metadata({ examples: ['Goddard'] })),
                    avatar_path: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          '/https://secure.gravatar.com/avatar/f248ec34f953bc62cafcbdd81fddd6b6.jpg',
                        ],
                      }),
                    ),
                    rating: v.any(),
                  }),
                ),
                content: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Pretty awesome movie.  It shows what one crazy person can convince other crazy people to do.  Everyone needs something to believe in.  I recommend Jesus Christ, but they want Tyler Durden.',
                    ],
                  }),
                ),
                created_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2018-06-09T17:51:53.359Z'] }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['5b1c13b9c3a36848f2026384'] })),
                updated_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2021-06-23T15:58:09.421Z'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://www.themoviedb.org/review/5b1c13b9c3a36848f2026384'],
                  }),
                ),
              }),
            ),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [8] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdSimilar: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3YAldML4EDyoC6RBpzceALigrAZ.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9300] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Orlando'] }))),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'England, 1600. Queen Elizabeth I promises Orlando, a young nobleman obsessed with poetry, that she will grant him land and fortune if he agrees to satisfy a very particular request.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.768] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/xvz0qZkXXMq3dH2Revxii8drxWc.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1992-12-11'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Orlando'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.966] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [262] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [364] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [7269] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdTranslations: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ar'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['العربية'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Arabic'] })),
                data: v.object({
                  homepage: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  overview: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'إدوارد يتعرض لضغوط حتى يصل به الحال إلى أنه لا يستطيع النوم لفتراتٍ طويلة، لكنه يجد بعض السلام في جلسات العلاج النفسي الجماعي، يتعرف إدوارد على أحد الأشخاص وهو (تايلر ديردن) الذي يحرره من تعلقه بالأشياء الذي تستعبده ،ثم يحرره من خوفه من الناس. يقومان معًا بإنشاء نادي القتال الذي يجذب الكثير من الأفراد المحبطين ،الذين يقومون بإخراج طاقة غضبهم وكرههم للعالم في القتال.',
                        ],
                      }),
                    ),
                  ),
                  runtime: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [0] }),
                  ),
                  tagline: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                  title: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                }),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdVideos: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        results: v.optional(
          v.array(
            v.object({
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Fight Club (1999) Trailer - Starring Brad Pitt, Edward Norton, Helena Bonham Carter',
                    ],
                  }),
                ),
              ),
              key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['O-b2VfmmbyA'] }))),
              site: v.optional(v.pipe(v.string(), v.metadata({ examples: ['YouTube'] }))),
              size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [720] }),
              ),
              type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Trailer'] }))),
              official: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              published_at: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2016-03-05T02:03:14.000Z'] })),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['639d5326be6d88007f170f44'] })),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdWatchProviders: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        results: v.optional(
          v.partial(
            v.object({
              AE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AE'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              AL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AL'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              AR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AR'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              AT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AT'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              AU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AU'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              BA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BA'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              BB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BB'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              BE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BE'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              BG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BG'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              BH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BH'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              BO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BO'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              BR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BR'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              BS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BS'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              CA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CA'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/sB5vHrmYmliwUvBwZe8HpXo9r8m.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [305] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Crave Starz'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              CH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CH'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [150] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['blue TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [150] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['blue TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              CL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CL'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              CO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CO'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              CR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CR'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              CV: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CV'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                }),
              ),
              CZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CZ'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/wTF37o4jOkQfjnWe41gmeuASYZA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [308] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['O2 TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              DE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DE'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              DK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DK'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              DO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DO'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              EC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EC'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              EE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EE'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              EG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EG'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              ES: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ES'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  ads: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              FI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FI'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              FJ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FJ'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              FR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FR'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              GB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GB'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              GF: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GF'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              GI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GI'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              GR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GR'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              GT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GT'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              HK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HK'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              HN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HN'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              HR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HR'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  ads: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xrHrIraInfRXnrz1zHhY1tXJowg.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [572] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['RTL Play'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              HU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HU'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              ID: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ID'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [122] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Hotstar'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              IE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IE'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              IL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IL'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              IN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IN'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              IQ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IQ'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              IS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IS'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              IT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IT'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              JM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JM'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              JO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JO'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              JP: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JP'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/g8jqHtXJsMlc8B1Gb0Rt8AvUJMn.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [85] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['dTV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              KR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=KR'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [356] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['wavve'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              KW: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=KW'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              LB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LB'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              LI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LI'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              LT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LT'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [553] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Telia Play'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [15] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              LV: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LV'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              MD: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MD'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [26] }),
                      ),
                    }),
                  ),
                }),
              ),
              MK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MK'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              MT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MT'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              MU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MU'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [15] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [15] }),
                      ),
                    }),
                  ),
                }),
              ),
              MX: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MX'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              MY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MY'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [122] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Hotstar'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              MZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MZ'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [16] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [16] }),
                      ),
                    }),
                  ),
                }),
              ),
              NL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NL'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [71] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Pathé Thuis'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [71] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Pathé Thuis'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              NO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NO'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              NZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NZ'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              OM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=OM'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PA'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PE'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              PH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PH'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PK'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/t2yyOv40HZeVlLjYsCsPHnWLk4W.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Netflix'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              PL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PL'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PS'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PT'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/dUeHhim2WUZz8S7EWjv0Ws6anRP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [242] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Meo'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              PY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PY'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              QA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=QA'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              RO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RO'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              RS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RS'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              RU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RU'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [113] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Ivi'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [113] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Ivi'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/zLM7f1w2L8TU2Fspzns72m6h3yY.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [501] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Wink'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1000] }),
                      ),
                    }),
                  ),
                }),
              ),
              SA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SA'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              SE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SE'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              SG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SG'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              SI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SI'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [35] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Rakuten TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              SK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SK'],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              SM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SM'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [337] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Disney Plus'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              SV: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SV'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              TH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TH'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [122] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Hotstar'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              TR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TR'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              TT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TT'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              TW: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TW'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              UG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=UG'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [16] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [16] }),
                      ),
                    }),
                  ),
                }),
              ),
              US: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=US'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jPXksae158ukMLFhhlNvzsvaEyt.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [257] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['fuboTV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              UY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=UY'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              VE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=VE'],
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              YE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=YE'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ZA'],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [119] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Prime Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3MovieMovieIdRating: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3MovieMovieIdRating: t.procedure
    .input(
      v.object({
        movie_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [13] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was deleted successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkId: t.procedure
    .input(
      v.object({
        network_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        headquarters: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['New York City, New York'] })),
        ),
        homepage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['https://www.hbo.com'] }))),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [49] })),
        logo_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HBO'] }))),
        origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdAlternativeNames: t.procedure
    .input(
      v.object({
        network_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [49] })),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.metadata({ examples: ['Home Box Office'] })),
                type: v.pipe(v.string(), v.metadata({ examples: [''] })),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdImages: t.procedure
    .input(
      v.object({
        network_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [49] })),
        logos: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(
                v.optional(v.number(), 0),
                v.metadata({ examples: [2.425287356321839] }),
              ),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })),
              ),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [174] }),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5a7a67a40e0a26020a000091'] })),
              ),
              file_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['.svg'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.318] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [422] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPopular: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [224513] }),
              ),
              known_for: v.optional(
                v.array(
                  v.object({
                    adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    backdrop_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'] }),
                      ),
                    ),
                    genre_ids: v.optional(
                      v.array(
                        v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 0),
                          v.metadata({ examples: [878] }),
                        ),
                      ),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [335984] }),
                    ),
                    media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
                    original_language: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                    ),
                    original_title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Blade Runner 2049'] })),
                    ),
                    overview: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                          ],
                        }),
                      ),
                    ),
                    poster_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'] }),
                      ),
                    ),
                    release_date: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['2017-10-04'] })),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Blade Runner 2049'] })),
                    ),
                    video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    vote_average: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [7.5] }),
                    ),
                    vote_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [11771] }),
                    ),
                  }),
                ),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ana de Armas'] }))),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [343.33] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'] })),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [500] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [10000] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonId: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        append_to_response: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        also_known_as: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Thomas Jeffrey Hanks'] }))),
        ),
        biography: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
              ],
            }),
          ),
        ),
        birthday: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1956-07-09'] }))),
        deathday: v.optional(v.any()),
        gender: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2] }),
        ),
        homepage: v.optional(v.any()),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['nm0000158'] }))),
        known_for_department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Acting'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Tom Hanks'] }))),
        place_of_birth: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Concord, California, USA'] })),
        ),
        popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [82.989] })),
        profile_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'] })),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdChanges: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['biography'] })),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['640469b113654500ba4e859a'] }),
                      ),
                      action: v.pipe(v.string(), v.metadata({ examples: ['added'] })),
                      time: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['2023-03-05 10:06:41 UTC'] }),
                      ),
                      iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ca'] })),
                      iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['ES'] })),
                      value: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'Thomas "Tom" Jeffrey Hanks (Concord, Califòrnia, 9 de juliol de 1956) és un actor de cinema i productor estatunidenc, guanyador dues vegades de l\'Oscar al millor actor i considerat un dels més versàtils i talentosos del cinema actual.\n\nHanks és l\'actor que més diners ha guanyat de tota la història del cinema amb un total de gairebé sis mil milions de dòlars (setembre 2006). És també copropietari de Playtone, una companyia de producció de pel·lícules.',
                          ],
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdCombinedCredits: t.procedure
    .input(v.object({ person_id: v.string(), language: v.optional(v.string(), 'en-US') }))
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [35] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [62.225] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1994-06-23'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.481] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [24535] }),
              ),
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['52fe420ec3a36847f800074f'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [99] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [87061] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['fr'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Le Voyage extraordinaire'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.007] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2011-12-08'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Extraordinary Voyage'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.6] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [47] }),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5d818a63d34eb3002c4f8fea'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crew'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Thanks'] }))),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdExternalIds: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
        freebase_mid: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/m/0bxtg'] }))),
        freebase_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/en/tom_hanks'] }))),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['nm0000158'] }))),
        tvrage_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [14293] }),
        ),
        wikidata_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2263'] }))),
        facebook_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TomHanks'] }))),
        instagram_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tomhanks'] }))),
        tiktok_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tomhanks'] }))),
        twitter_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tomhanks'] }))),
        youtube_id: v.optional(v.any()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdImages: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [287] })),
        profiles: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.666] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [980] }),
              ),
              iso_639_1: v.optional(v.any()),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/cckcYc2v0yh1tc9QjRelptcOBko.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.288] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [89] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [653] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonLatest: t.procedure
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        also_known_as: v.optional(v.array(v.any())),
        biography: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        birthday: v.optional(v.any()),
        deathday: v.optional(v.any()),
        gender: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        homepage: v.optional(v.any()),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [4064343] }),
        ),
        imdb_id: v.optional(v.any()),
        known_for_department: v.optional(v.any()),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ángel Cruz'] }))),
        place_of_birth: v.optional(v.any()),
        popularity: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        profile_path: v.optional(v.any()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdMovieCredits: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [35] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [62.225] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1994-06-23'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.481] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [24535] }),
              ),
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['52fe420ec3a36847f800074f'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [99] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [87061] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['fr'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Le Voyage extraordinaire'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.007] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2011-12-08'] })),
              ),
              title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Extraordinary Voyage'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.6] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [47] }),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5d818a63d34eb3002c4f8fea'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crew'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Thanks'] }))),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTvCredits: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ttvojTMgaIN7U8gqB5LlNqO4vPN.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10767] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1900] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['LIVE with Kelly and Mark'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'A morning talk show with A-list celebrity guests, top-notch performances and one-of-a-kind segments that are unrivaled on daytime television, plus spontaneous, hilarious and unpredictable talk.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [700.508] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/l5y8egG27p2fSTyq8s21SQMmQLy.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1988-09-05'] })),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['LIVE with Kelly and Mark'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.4] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [25] }),
              ),
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['52571af019c29571140d5c92'] })),
              ),
              episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/6uMA6EAiwcsCqQJwWgYwtORvE0v.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [35] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2391] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tales from the Crypt'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Cadaverous scream legend the Crypt Keeper is your macabre host for these forays of fright and fun based on the classic E.C. Comics tales from back in the day. So shamble up to the bar and pick your poison. Will it be an insane Santa on a personal slay ride? Honeymooners out to fulfill the "til death do we part" vow ASAP?',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [24.88] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/dDfXQH6Kg2JNASI0dqNALukjhk1.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1989-06-10'] })),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tales from the Crypt'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.978] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [757] }),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['525734f3760ee3776a397211'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Directing'] }))),
              episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Director'] }))),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTaggedImages: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(
                v.optional(v.number(), 0),
                v.metadata({ examples: [0.6666666666666666] }),
              ),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/1wY4psJ5NVEhCuOYROwLH2XExM2.jpg'] })),
              ),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1500] }),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5b235d740e0a265b5d0031d9'] })),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.456] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [7] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1000] }),
              ),
              image_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['poster'] }))),
              media: v.optional(
                v.object({
                  adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                  backdrop_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/bdD39MpSVhKjxarTxLSfX6baoMP.jpg'] }),
                    ),
                  ),
                  id: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [857] }),
                  ),
                  title: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Saving Private Ryan'] })),
                  ),
                  original_language: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                  ),
                  original_title: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Saving Private Ryan'] })),
                  ),
                  overview: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'As U.S. troops storm the beaches of Normandy, three brothers lie dead on the battlefield, with a fourth trapped behind enemy lines. Ranger captain John Miller and seven men are tasked with penetrating German-held territory and bringing the boy home.',
                        ],
                      }),
                    ),
                  ),
                  poster_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg'] }),
                    ),
                  ),
                  media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
                  genre_ids: v.optional(
                    v.array(
                      v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [18] }),
                      ),
                    ),
                  ),
                  popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [70.45] })),
                  release_date: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['1998-07-24'] })),
                  ),
                  video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                  vote_average: v.pipe(
                    v.optional(v.number(), 0),
                    v.metadata({ examples: [8.208] }),
                  ),
                  vote_count: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [14134] }),
                  ),
                }),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [13] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTranslations: t.procedure
    .input(
      v.object({
        person_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [31] })),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
                data: v.partial(
                  v.object({
                    biography: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
                        ],
                      }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Tom Hanks'] })),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ReviewReviewId: t.procedure
    .input(v.object({ review_id: v.string() }))
    .output(
      v.object({
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['640b2aeecaaca20079decdcc'] }))),
        author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ricardo Oliveira'] }))),
        author_details: v.optional(
          v.object({
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ricardo Oliveira'] }))),
            username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['RSOliveira'] }))),
            avatar_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/23Cl7rhsknc7IIAcZZAGKzovjTu.jpg'] })),
            ),
            rating: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [9] }),
            ),
          }),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '"The Last of Us" is a post-apocalyptic TV series based on the popular video game of the same name. The story follows the journey of Joel, a smuggler, and Ellie, a teenage girl who may be the key to finding a cure for a deadly fungal infection that has ravaged the world.\r\n\r\nThe series features outstanding performances from Pedro Pascal as Joel, Bella Ramsey as Ellie, and Anna Torv as Tess. The chemistry between the main characters is excellent, and the casting is spot-on.\r\n\r\nThe show\'s writing is superb, and it captures the essence of the video game while adding a fresh perspective. The narrative is engaging, and the pacing is just right, with each episode leaving you on the edge of your seat, eager to see what happens next.\r\n\r\nThe show\'s production value is top-notch, with stunning visuals and cinematography that capture the bleak and haunting atmosphere of a post-apocalyptic world. The use of practical effects and makeup is impressive and adds to the overall immersion of the story.\r\n\r\nOverall, "The Last of Us" is an outstanding TV series that does justice to the source material. It\'s a must-watch for fans of the video game and anyone who enjoys gripping and emotional storytelling. I would rate it a 9 out of 10.\r\n\r\n \r\n\r\nWritten and Reviewed by RSOliveira',
              ],
            }),
          ),
        ),
        created_at: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2023-03-10T13:04:46.674Z'] })),
        ),
        iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        media_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [100088] }),
        ),
        media_title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Last of Us'] }))),
        media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tv'] }))),
        updated_at: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2023-03-10T13:04:46.734Z'] })),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://www.themoviedb.org/review/640b2aeecaaca20079decdcc'],
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCollection: t.procedure
    .input(
      v.object({
        query: v.string(),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/zuW6fOiusv4X9nnW3paHGfXcSll.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [86311] }),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Avengers Collection'] })),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['The Avengers Collection'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'A superhero film series produced by Marvel Studios based on the Marvel Comics superhero team of the same name, and part of the Marvel Cinematic Universe (MCU).  The series features an ensemble cast from the Marvel Cinematic Universe series films, as they join forces for the peacekeeping organization S.H.I.E.L.D. led by Nick Fury.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/yFSIUVTCvgYrpalUktulvk3Gi5Y.jpg'] })),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCompany: t.procedure
    .input(
      v.object({
        query: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3268] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HBO'] }))),
              origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [22] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchKeyword: t.procedure
    .input(
      v.object({
        query: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [262419] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lost'] }))),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [5] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [84] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMovie: t.procedure
    .input(
      v.object({
        query: v.string(),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        primary_release_year: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        region: v.optional(v.string()),
        year: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [550] }),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Fight Club'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground "fight clubs" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [73.433] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'] })),
              ),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1999-10-15'] })),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Fight Club'] }))),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.433] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [26279] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [39] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMulti: t.procedure
    .input(
      v.object({
        query: v.string(),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/aDYSnJAK0BTVeE8osOy22Kz3SXY.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [11] }),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Star Wars'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [12] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [78.047] })),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['1977-05-25'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.208] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [18528] }),
              ),
              name: v.optional(v.string()),
              original_name: v.optional(v.string()),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [11] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [201] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchPerson: t.procedure
    .input(
      v.object({
        query: v.string(),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [31] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Tom Hanks'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tom Hanks'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [84.631] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'] })),
              ),
              known_for: v.optional(
                v.array(
                  v.object({
                    adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    backdrop_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] }),
                      ),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [13] }),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] })),
                    ),
                    original_language: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                    ),
                    original_title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Forrest Gump'] })),
                    ),
                    overview: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                          ],
                        }),
                      ),
                    ),
                    poster_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] }),
                      ),
                    ),
                    media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
                    genre_ids: v.optional(
                      v.array(
                        v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 0),
                          v.metadata({ examples: [35] }),
                        ),
                      ),
                    ),
                    popularity: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [67.209] }),
                    ),
                    release_date: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['1994-06-23'] })),
                    ),
                    video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    vote_average: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [8.481] }),
                    ),
                    vote_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [24525] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchTv: t.procedure
    .input(
      v.object({
        query: v.string(),
        first_air_date_year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        include_adult: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1396] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [298.884] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2008-01-20'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] }))),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.879] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [11536] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingAllTimeWindow: t.procedure
    .input(
      v.object({
        time_window: v.optional(v.picklist(['day', 'week']), 'day'),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [934433] }),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [27] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [609.941] })),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-03-08'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.374] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [684] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1000] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [20000] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingMovieTimeWindow: t.procedure
    .input(
      v.object({
        time_window: v.optional(v.picklist(['day', 'week']), 'day'),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [934433] }),
              ),
              title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_title: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Scream VI'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [27] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [609.941] })),
              release_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-03-08'] })),
              ),
              video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.374] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [684] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1000] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [20000] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingPersonTimeWindow: t.procedure
    .input(
      v.object({
        time_window: v.optional(v.picklist(['day', 'week']), 'day'),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [224513] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ana de Armas'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Ana de Armas'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['person'] }))),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [349.766] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'] })),
              ),
              known_for: v.optional(
                v.array(
                  v.object({
                    adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    backdrop_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'] }),
                      ),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [335984] }),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Blade Runner 2049'] })),
                    ),
                    original_language: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                    ),
                    original_title: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Blade Runner 2049'] })),
                    ),
                    overview: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                          ],
                        }),
                      ),
                    ),
                    poster_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'] }),
                      ),
                    ),
                    media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['movie'] }))),
                    genre_ids: v.optional(
                      v.array(
                        v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 0),
                          v.metadata({ examples: [878] }),
                        ),
                      ),
                    ),
                    popularity: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [79.571] }),
                    ),
                    release_date: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['2017-10-04'] })),
                    ),
                    video: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    vote_average: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [7.531] }),
                    ),
                    vote_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [11771] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1000] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [20000] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingTvTimeWindow: t.procedure
    .input(
      v.object({
        time_window: v.optional(v.picklist(['day', 'week']), 'day'),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/8P15FsYcTwQZ4G5rRMd1TKD14Aq.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [103768] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Sweet Tooth'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Sweet Tooth'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "On a perilous adventure across a post-apocalyptic world, a lovable boy who's half-human and half-deer searches for a new beginning with a gruff protector.",
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/dBxxtfhC4vYrxB2fLsSxOTY2dQc.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tv'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [137.498] })),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2021-06-04'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.928] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1094] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1000] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [20000] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvAiringToday: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-01-23'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9648] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [202250] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] }))),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['PH'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tl'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [2797.914] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })),
              ),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [14] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [265] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvOnTheAir: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        timezone: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-01-23'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9648] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [202250] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] }))),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['PH'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tl'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [2797.914] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })),
              ),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [58] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1151] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvPopular: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-01-23'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9648] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [202250] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] }))),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['PH'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tl'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Dirty Linen'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [2797.914] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })),
              ),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [13] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [7416] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [148302] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvTopRated: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/99vBORZixICa32Pwdwj0lWcr8K.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2021-09-03'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10764] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [130392] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ["The D'Amelio Show"] }))),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ["The D'Amelio Show"] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'From relative obscurity and a seemingly normal life, to overnight success and thrust into the Hollywood limelight overnight, the D’Amelios are faced with new challenges and opportunities they could not have imagined.',
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [12.459] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/phv2Jc4H8cvRzvTKb9X1uKMboTu.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.9] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3190] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [142] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2833] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesId: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        append_to_response: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        backdrop_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/6LWy0jvMpmjoS9fojNgHIKoWL05.jpg'] })),
        ),
        created_by: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9813] }),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8c219c2956ff604858a'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['David Benioff'] }))),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/xvNN5huL0X8yJ7h3IZfGG4O2zBD.jpg'] })),
              ),
            }),
          ),
        ),
        episode_run_time: v.optional(
          v.array(
            v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [60] })),
          ),
        ),
        first_air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] }))),
        genres: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [10765] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Sci-Fi & Fantasy'] }))),
            }),
          ),
        ),
        homepage: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://www.hbo.com/game-of-thrones'] })),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        in_production: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        languages: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['en'] })))),
        last_air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2019-05-19'] }))),
        last_episode_to_air: v.optional(
          v.object({
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [1551830] }),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['The Iron Throne'] }))),
            overview: v.optional(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    "In the aftermath of the devastating attack on King's Landing, Daenerys must face the survivors.",
                  ],
                }),
              ),
            ),
            vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [4.809] })),
            vote_count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [241] }),
            ),
            air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2019-05-19'] }))),
            episode_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [6] }),
            ),
            production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['806'] }))),
            runtime: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [80] }),
            ),
            season_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [8] }),
            ),
            show_id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [1399] }),
            ),
            still_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/zBi2O5EJfgTS6Ae0HdAYLm9o2nf.jpg'] })),
            ),
          }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Game of Thrones'] }))),
        next_episode_to_air: v.optional(v.any()),
        networks: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [49] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HBO'] }))),
              origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            }),
          ),
        ),
        number_of_episodes: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [73] }),
        ),
        number_of_seasons: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [8] }),
        ),
        origin_country: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] })))),
        original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
        original_name: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Game of Thrones'] })),
        ),
        overview: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
              ],
            }),
          ),
        ),
        popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [346.098] })),
        poster_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg'] })),
        ),
        production_companies: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [76043] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/9RO2vbQ67otPrBLXCaC8UMp3Qat.png'] })),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Revolution Sun Studios'] })),
              ),
              origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            }),
          ),
        ),
        production_countries: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['GB'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['United Kingdom'] })),
              }),
            ),
          ),
        ),
        seasons: v.optional(
          v.array(
            v.object({
              air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2010-12-05'] }))),
              episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [272] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3627] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Specials'] }))),
              overview: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/kMTcwNRfFKCZ0O2OaBZS0nZ2AIe.jpg'] })),
              ),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        spoken_languages: v.optional(
          v.array(
            v.partial(
              v.object({
                english_name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
              }),
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ended'] }))),
        tagline: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Winter Is Coming'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Scripted'] }))),
        vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.438] })),
        vote_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [21390] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAccountStates: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.optional(v.string()),
        guest_session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        favorite: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        rated: v.optional(
          v.object({
            value: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [9] }),
            ),
          }),
        ),
        watchlist: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAggregateCredits: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1223786] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Emilia Clarke'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Emilia Clarke'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [42.737] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/u59kTmNHXzaGZqokivxLPiBVIML.jpg'] })),
              ),
              roles: v.optional(
                v.array(
                  v.object({
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['5256c8af19c2956ff60479f6'] })),
                    ),
                    character: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Daenerys Targaryen'] })),
                    ),
                    episode_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [78] }),
                    ),
                  }),
                ),
              ),
              total_episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [78] }),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [6] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [6411] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Art'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Deborah Riley'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Deborah Riley'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.4] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/cjhADpqdrnwB1PdDUKaBnWrIj2Q.jpg'] })),
              ),
              jobs: v.optional(
                v.array(
                  v.object({
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['54eee9e5c3a3686d5800584e'] })),
                    ),
                    job: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Production Design'] })),
                    ),
                    episode_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [43] }),
                    ),
                  }),
                ),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Art'] }))),
              total_episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [43] }),
              ),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAlternativeTitles: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['AL'] })),
                title: v.pipe(v.string(), v.metadata({ examples: ['Froni i shpatave'] })),
                type: v.pipe(v.string(), v.metadata({ examples: [''] })),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdChanges: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        end_date: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['images'] })),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['640435cf021cee0084710972'] }),
                      ),
                      action: v.pipe(v.string(), v.metadata({ examples: ['updated'] })),
                      time: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['2023-03-05 06:25:19 UTC'] }),
                      ),
                      iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                      iso_3166_1: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      value: v.partial(
                        v.object({
                          poster: v.partial(
                            v.object({
                              file_path: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'] }),
                              ),
                              iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                            }),
                          ),
                        }),
                      ),
                      original_value: v.partial(
                        v.object({
                          poster: v.partial(
                            v.object({
                              file_path: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'] }),
                              ),
                              iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['fr'] })),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdContentRatings: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                descriptors: v.array(v.any()),
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['DE'] })),
                rating: v.pipe(v.string(), v.metadata({ examples: ['16'] })),
              }),
            ),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdCredits: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22970] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [30.6] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })),
              ),
              character: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tyrion Lannister'] })),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8b219c2956ff6047cd8'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1406855] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Production'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Duncan Muggoch'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Duncan Muggoch'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.592] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ukGjJ62Ejd4cFziald03G34Fsrp.jpg'] })),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5ceab029c3a3682e93217a85'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Production'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Producer'] }))),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdEpisodeGroups: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        results: v.optional(
          v.array(
            v.object({
              description: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [102] }),
              ),
              group_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9] }),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5e9077d2e640d600151f32bd'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Aired Order'] }))),
              network: v.optional(
                v.object({
                  id: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [49] }),
                  ),
                  logo_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] }),
                    ),
                  ),
                  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HBO'] }))),
                  origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
                }),
              ),
              type: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdExternalIds: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tt0944947'] }))),
        freebase_mid: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/m/0524b41'] }))),
        freebase_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/en/game_of_thrones'] })),
        ),
        tvdb_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [121361] }),
        ),
        tvrage_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [24493] }),
        ),
        wikidata_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q23572'] }))),
        facebook_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GameOfThrones'] }))),
        instagram_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['gameofthrones'] }))),
        twitter_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GameOfThrones'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdImages: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_image_language: v.optional(v.string()),
        language: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        backdrops: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.778] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [800] }),
              ),
              iso_639_1: v.optional(v.any()),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.622] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [20] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1422] }),
              ),
            }),
          ),
        ),
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        logos: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.203] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [79] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['he'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.312] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [411] }),
              ),
            }),
          ),
        ),
        posters: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.667] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [900] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pt'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.258] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [6] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [600] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdKeywords: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['based on novel or book'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [818] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvLatest: t.procedure
    .output(
      v.object({
        adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
        backdrop_path: v.optional(v.any()),
        created_by: v.optional(v.array(v.any())),
        episode_run_time: v.optional(v.array(v.any())),
        first_air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        genres: v.optional(v.array(v.any())),
        homepage: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [225491] }),
        ),
        in_production: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        languages: v.optional(v.array(v.any())),
        last_air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-04-21'] }))),
        last_episode_to_air: v.optional(
          v.object({
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [4398801] }),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Episode 8'] }))),
            overview: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
            vote_average: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [0] }),
            ),
            vote_count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [0] }),
            ),
            air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-04-21'] }))),
            episode_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [8] }),
            ),
            production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
            runtime: v.optional(v.any()),
            season_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [1] }),
            ),
            show_id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [225491] }),
            ),
            still_path: v.optional(v.any()),
          }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['妖怪传'] }))),
        next_episode_to_air: v.optional(v.any()),
        networks: v.optional(v.array(v.any())),
        number_of_episodes: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        number_of_seasons: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        origin_country: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['CN'] })))),
        original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['zh'] }))),
        original_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['妖怪传'] }))),
        overview: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        popularity: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        poster_path: v.optional(v.any()),
        production_companies: v.optional(v.array(v.any())),
        production_countries: v.optional(v.array(v.any())),
        seasons: v.optional(
          v.array(
            v.object({
              air_date: v.optional(v.any()),
              episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [338956] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Season 1'] }))),
              overview: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              poster_path: v.optional(v.any()),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        ),
        spoken_languages: v.optional(v.array(v.any())),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Returning Series'] }))),
        tagline: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Scripted'] }))),
        vote_average: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
        vote_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdLists: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              description: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
              favorite_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [8257231] }),
              ),
              item_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [182] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Done'] }))),
              poster_path: v.optional(v.any()),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [96] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1906] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdRecommendations: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1396] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] }))),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Breaking Bad'] })),
              ),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                    ],
                  }),
                ),
              ),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })),
              ),
              media_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tv'] }))),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [292.904] })),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2008-01-20'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.878] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [11544] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [2] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [40] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdReviews: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.partial(
              v.object({
                author: v.pipe(v.string(), v.metadata({ examples: ['lmao7'] })),
                author_details: v.object({
                  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lmao7'] }))),
                  username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lmao7'] }))),
                  avatar_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/ekmYOUU4tfx9zGGadjRdE7UPce.jpg'] }),
                    ),
                  ),
                  rating: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9] }),
                  ),
                }),
                content: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "I started watching when it came out as I heard that fans of LOTR also liked this. I stopped watching after Season 1 as I was devastated lol kinda. Only 2015 I decided to continue watching and got addicted like it seemed complicated at first, too many stories and characters. I even used a guide from internet like family tree per house while watching or GOT wiki so I can have more background on the characters. For a TV series, this show can really take you to a different world and never knowing what will happen. It is very daring that any time anybody can just die (I learned not to be attached and have accepted that they will all die so I won't be devastated hehe). I have never read the books but the show is entertaining and you will really root for your faves and really hate on those you hate. \r\n\r\nFantasy, action, drama, comedy, love...and lots of surprises!",
                    ],
                  }),
                ),
                created_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2017-02-20T05:47:28.872Z'] }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['58aa82f09251416f92006a3a'] })),
                updated_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2021-06-23T15:57:54.649Z'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://www.themoviedb.org/review/58aa82f09251416f92006a3a'],
                  }),
                ),
              }),
            ),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [11] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdScreenedTheatrically: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1159054] }),
              ),
              episode_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [10] }),
              ),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [5] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSimilar: t.procedure
    .input(
      v.object({
        series_id: v.string(),
        language: v.optional(v.string(), 'en-US'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .output(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [1] })),
        results: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              backdrop_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/zcFSvWa34nDn2NcqOPuthyOIBWT.jpg'] })),
              ),
              genre_ids: v.optional(
                v.array(
                  v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [18] }),
                  ),
                ),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [197063] }),
              ),
              origin_country: v.optional(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['KR'] }))),
              ),
              original_language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ko'] }))),
              original_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['종이달'] }))),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "A thriller drama about Yoo I-hwa, a stay-at-home mom living her comfortable and contented life without desires, but to her husband's indifference. While working as a bank contract employee, she unexpectedly touches money from VIP clients and gradually falls into an irreversible collapse.",
                    ],
                  }),
                ),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [12.299] })),
              poster_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/xXWynVdMGyJXBUDvIN27AXM3iJJ.jpg'] })),
              ),
              first_air_date: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2023-04-10'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Pale Moon'] }))),
              vote_average: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [7] }),
              ),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
            }),
          ),
        ),
        total_pages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [82] }),
        ),
        total_results: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1639] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdTranslations: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ar'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['العربية'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Arabic'] })),
                data: v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.metadata({ examples: ['صراع العروش'] })),
                    overview: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'تتقاتل سبع عائلات نبيلة من أجل السيطرة على أرض - ويستيروس - الأسطورية. الاحتكاك بين العوائل يؤدي إلى حرب واسعة النطاق.  في حين يستيقظ الشر القديم في أقصى الشمال. وفي خضم الحرب، نظام عسكري مهمَل - حرس الليل - هم كل ما يقف بين عالم الإنسان والأهوال الجليدية.',
                        ],
                      }),
                    ),
                    homepage: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    tagline: v.pipe(v.string(), v.metadata({ examples: ['الشتاء قادم'] })),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdVideos: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_video_language: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['Inside Game of Thrones: A Story in Camera Work – BTS (HBO)'],
                  }),
                ),
              ),
              key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['y2ZJ3lTaREY'] }))),
              site: v.optional(v.pipe(v.string(), v.metadata({ examples: ['YouTube'] }))),
              size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1080] }),
              ),
              type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Behind the Scenes'] }))),
              official: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
              published_at: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2019-03-25T14:00:06.000Z'] })),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5c999b48c3a36863b73b9d42'] })),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdWatchProviders: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1399] }),
        ),
        results: v.optional(
          v.partial(
            v.object({
              AE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              AR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              AT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/y0kyIFElN5sJAsmW8Txj69wzrD2.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [321] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky X'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [23] }),
                      ),
                    }),
                  ),
                }),
              ),
              AU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/d3ixI1no0EpTj2i7u0Sd2DBXVlG.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [385] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['BINGE'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              BA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              BB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              BE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/pq8p1umEnJjdFAP1nFvNArTR61X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [311] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Be TV Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              BG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [15] }),
                      ),
                    }),
                  ),
                }),
              ),
              BO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              BR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              BS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              CA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/gJ3yVMWouaVj6iHd59TISJ1TlM5.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [230] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Crave'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              CH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/sHP8XLo4Ac4WMbziRyAdRQdb76q.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [210] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              CI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              CL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              CO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              CR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              CZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [22] }),
                      ),
                    }),
                  ),
                }),
              ),
              DE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/MiVcYLkztM6qqLeVSYWHFCUcXx.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['WOW'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              DK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              DO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              DZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              EC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/cDzkhgvozSr4GW2aRdV22uDuFpw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [339] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Movistar Play'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              EG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              ES: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              FI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              FR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/loOaayvNiLnD0zKl70TO2L5vlAL.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1870] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Pass Warner Amazon Channel'] }),
                        ),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [95] }),
                      ),
                    }),
                  ),
                }),
              ),
              GB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              GF: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GF',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              GH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              GQ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              GT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              HK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [40] }),
                      ),
                    }),
                  ),
                }),
              ),
              HN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              HR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [34] }),
                      ),
                    }),
                  ),
                }),
              ),
              HU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [22] }),
                      ),
                    }),
                  ),
                }),
              ),
              ID: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [14] }),
                      ),
                    }),
                  ),
                }),
              ),
              IE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/2pCbao1J9s0DMak2KKnEzmzHni8.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [130] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              IL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                }),
              ),
              IQ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              IT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/cksgBjTHV3rzAVaO2zUyS1mH4Ke.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [40] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Chili'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              JM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              JP: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/npg1OiBidQSndMsBZwgEPOYU6Jq.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [84] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['U-NEXT'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              KE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              KR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [356] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['wavve'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              LB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                }),
              ),
              LT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [553] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Telia Play'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [15] }),
                      ),
                    }),
                  ),
                }),
              ),
              LY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              MD: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [26] }),
                      ),
                    }),
                  ),
                }),
              ),
              MK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                }),
              ),
              MU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              MX: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              MY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [14] }),
                      ),
                    }),
                  ),
                }),
              ),
              MZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              NE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              NG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              NL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [47] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              NO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              NZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/od4YNSSLgOP3p8EtQTnEYfrPa77.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [273] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Neon TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              PA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              PE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              PH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              PL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/l5Wxbsgral716BOtZsGyPVNn8GC.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [250] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Horizon'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bZNXgd8fwVTD68aAGlElkpAtu7b.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [549] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['IPLA'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [17] }),
                      ),
                    }),
                  ),
                }),
              ),
              PS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PS',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              PT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              PY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              RO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [17] }),
                      ),
                    }),
                  ),
                }),
              ),
              RS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [32] }),
                      ),
                    }),
                  ),
                }),
              ),
              RU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/w1T8s7FqakcfucR8cgOvbe6UeXN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [115] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Okko'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                  ads: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/3jJtMOIwtvcrCyeRMUvv4wsfhJk.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [577] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['TvIgle'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [22] }),
                      ),
                    }),
                  ),
                }),
              ),
              SA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              SC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              SE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [68] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Microsoft Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              SG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                }),
              ),
              SI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                }),
              ),
              SK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [37] }),
                      ),
                    }),
                  ),
                }),
              ),
              SN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              SV: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              TH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              TR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/z3XAGCCbDD3KTZFvc96Ytr3XR56.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [341] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['blutv'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                }),
              ),
              TT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              TW: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [425] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [40] }),
                      ),
                    }),
                  ),
                }),
              ),
              TZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              UG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              US: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                      ],
                    }),
                  ),
                  free: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              UY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kV8XFGI5OLJKl72dI8DtnKplfFr.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [467] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['DIRECTV GO'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              VE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [384] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdRating: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdRating: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [13] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was deleted successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumber: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        append_to_response: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        _id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5256c89f19c2956ff6046d47'] }))),
        air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] }))),
        episodes: v.optional(
          v.array(
            v.object({
              air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] }))),
              episode_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              episode_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['standard'] }))),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [63056] }),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Winter Is Coming'] }))),
              overview: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                    ],
                  }),
                ),
              ),
              production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['101'] }))),
              runtime: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [62] }),
              ),
              season_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              show_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1399] }),
              ),
              still_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.1] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [396] }),
              ),
              crew: v.optional(
                v.array(
                  v.object({
                    department: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Directing'] })),
                    ),
                    job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Director'] }))),
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['5256c8a219c2956ff6046e77'] })),
                    ),
                    adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    gender: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [2] }),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [44797] }),
                    ),
                    known_for_department: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Directing'] })),
                    ),
                    name: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Tim Van Patten'] })),
                    ),
                    original_name: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Tim Van Patten'] })),
                    ),
                    popularity: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [0.8004] }),
                    ),
                    profile_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/vwcARZBg4PEzOwnPsXdjRWeUVrZ.jpg'] }),
                      ),
                    ),
                  }),
                ),
              ),
              guest_stars: v.optional(
                v.array(
                  v.object({
                    character: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Benjen Stark'] })),
                    ),
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['5256c8b919c2956ff604836a'] })),
                    ),
                    order: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [61] }),
                    ),
                    adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
                    gender: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [2] }),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [119783] }),
                    ),
                    known_for_department: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
                    ),
                    name: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] })),
                    ),
                    original_name: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] })),
                    ),
                    popularity: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [0.8932] }),
                    ),
                    profile_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Season 1'] }))),
        networks: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [49] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HBO'] }))),
              origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
            }),
          ),
        ),
        overview: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Trouble is brewing in the Seven Kingdoms of Westeros. For the driven inhabitants of this visionary world, control of Westeros' Iron Throne holds the lure of great power. But in a land where the seasons can last a lifetime, winter is coming...and beyond the Great Wall that protects them, an ancient evil has returned. In Season One, the story centers on three primary areas: the Stark and the Lannister families, whose designs on controlling the throne threaten a tenuous peace; the dragon princess Daenerys, heir to the former dynasty, who waits just over the Narrow Sea with her malevolent brother Viserys; and the Great Wall--a massive barrier of ice where a forgotten danger is stirring.",
              ],
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        poster_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'] })),
        ),
        season_number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.4] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAccountStates: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.optional(v.string()),
        guest_session_id: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [63056] }),
              ),
              episode_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              rated: v.optional(
                v.object({
                  value: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [9] }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAggregateCredits: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22970] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [30.6] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })),
              ),
              roles: v.optional(
                v.array(
                  v.object({
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['5256c8b219c2956ff6047cd8'] })),
                    ),
                    character: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Tyrion Lannister'] })),
                    ),
                    episode_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [10] }),
                    ),
                  }),
                ),
              ),
              total_episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [10] }),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [9153] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Art'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Gemma Jackson'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Gemma Jackson'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.995] })),
              profile_path: v.optional(v.any()),
              jobs: v.optional(
                v.array(
                  v.object({
                    credit_id: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['54eee8b8c3a3686d5e005430'] })),
                    ),
                    job: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Production Design'] })),
                    ),
                    episode_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [10] }),
                    ),
                  }),
                ),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Art'] }))),
              total_episode_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [10] }),
              ),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeasonSeasonIdChanges: t.procedure
    .input(
      v.object({
        end_date: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        start_date: v.optional(v.string()),
        season_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['episode'] })),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['5717c8c69251414cfd00250f'] }),
                      ),
                      action: v.pipe(v.string(), v.metadata({ examples: ['updated'] })),
                      time: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['2016-04-20 18:21:58 UTC'] }),
                      ),
                      value: v.object({
                        episode_id: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 0),
                          v.metadata({ examples: [63056] }),
                        ),
                        episode_number: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 0),
                          v.metadata({ examples: [1] }),
                        ),
                      }),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberCredits: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22970] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [30.6] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })),
              ),
              character: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tyrion Lannister'] })),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8b219c2956ff6047cd8'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1223796] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Production'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Frank Doelger'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Frank Doelger'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.694] })),
              profile_path: v.optional(v.any()),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8c419c2956ff604867c'] })),
              ),
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Production'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Producer'] }))),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberExternalIds: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        freebase_mid: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/m/0gmd1gd'] }))),
        freebase_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/m/0gmd1gd'] }))),
        tvdb_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [364731] }),
        ),
        tvrage_id: v.optional(v.any()),
        wikidata_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q1658029'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberImages: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_image_language: v.optional(v.string()),
        language: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        posters: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [0.667] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1500] }),
              ),
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.514] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [18] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1000] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberTranslations: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ar'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['العربية'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Arabic'] })),
                data: v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    overview: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'سلسلة درامية مبنية على سلسلة روايات لـ جورج آر آر مارتن بعنوان "إيه سونغ أوف آيس أن فاير" والتي حققت مبيعات كبيرة وتتمحور حول الصراعات التي كانت تحدث في العصور الوسطى بين العائلات النبيلة للسيطرة على عرش وستيروس.',
                        ],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberVideos: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_video_language: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'] }),
                ),
              ),
              key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['e0Y8KpQpW8c'] }))),
              site: v.optional(v.pipe(v.string(), v.metadata({ examples: ['YouTube'] }))),
              size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1080] }),
              ),
              type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Recap'] }))),
              official: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
              published_at: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2015-05-19T16:31:23.000Z'] })),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5ce71a920e0a265ac0cfe497'] })),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberWatchProviders: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        language: v.optional(v.string(), 'en-US'),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        results: v.optional(
          v.partial(
            v.object({
              AD: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AD',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [24] }),
                      ),
                    }),
                  ),
                }),
              ),
              AE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              AG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              AR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/nr5UBW4IGKgBwmhpTMOfcvnX2vX.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [467] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['DIRECTV GO'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [12] }),
                      ),
                    }),
                  ),
                }),
              ),
              AT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                }),
              ),
              AU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/fejdSG7TwNQ5E0p6u7A6LVs280R.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [134] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Foxtel Now'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              BA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              BB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [23] }),
                      ),
                    }),
                  ),
                }),
              ),
              BE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [33] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kwftIxtjuCAROIcdd53UEjzSmca.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1857] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Telenet'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              BG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [21] }),
                      ),
                    }),
                  ),
                }),
              ),
              BH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                }),
              ),
              BO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              BR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              BS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [24] }),
                      ),
                    }),
                  ),
                }),
              ),
              BZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              CA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ewOptMVIYcOadMGGJz8DJueH2bH.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [230] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Crave'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              CH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Google Play Movies'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ytApMa9fThUQUFTn696AeNBrB8f.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [210] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              CI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [19] }),
                      ),
                    }),
                  ),
                }),
              ),
              CL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              CM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              CO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              CR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              CZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/489t5n9o1KhH7voGNQkrXT7vBKV.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1939] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Lepsi TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [26] }),
                      ),
                    }),
                  ),
                }),
              ),
              DE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Go'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [8] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              DK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                    }),
                  ),
                }),
              ),
              DO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              EC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/tRNA2CRgA4XHvd7Mx9dH3sFtDVb.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [339] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['MovistarTV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              EG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [20] }),
                      ),
                    }),
                  ),
                }),
              ),
              ES: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/f6TRLB3H4jDpFEZ0z2KWSSvu1SB.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [149] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Movistar Plus+ Ficción Total '] }),
                        ),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [32] }),
                      ),
                    }),
                  ),
                }),
              ),
              FI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/eglAxQEXSO13p6gNf3HKymrIu7y.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [540] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Elisa Viihde'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [18] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [54] }),
                      ),
                    }),
                  ),
                }),
              ),
              FR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [78] }),
                      ),
                    }),
                  ),
                }),
              ),
              GB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Now TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [43] }),
                      ),
                    }),
                  ),
                }),
              ),
              GG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GG',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [84] }),
                      ),
                    }),
                  ),
                }),
              ),
              GQ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              GT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              GY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              HK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [38] }),
                      ),
                    }),
                  ),
                }),
              ),
              HN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              HR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [33] }),
                      ),
                    }),
                  ),
                }),
              ),
              HU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              ID: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                    }),
                  ),
                }),
              ),
              IE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Now TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [130] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Sky Store'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [9] }),
                      ),
                    }),
                  ),
                }),
              ),
              IN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IN',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kVqjgpcwvDJOhCupjcLzwwtOp52.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2336] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['JioHotstar'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              IQ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              IT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [33] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Now TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              JM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [22] }),
                      ),
                    }),
                  ),
                }),
              ),
              JO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              JP: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/a5T7vNaGvoeckYO6rQkHolvyYf4.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [84] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['U-NEXT'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  rent: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              KE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              LB: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              LC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              MC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              MD: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [25] }),
                      ),
                    }),
                  ),
                }),
              ),
              ME: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ME',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              MG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              MK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [26] }),
                      ),
                    }),
                  ),
                }),
              ),
              ML: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ML',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              MU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              MX: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                }),
              ),
              MY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              MZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              NE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [19] }),
                      ),
                    }),
                  ),
                }),
              ),
              NG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [21] }),
                      ),
                    }),
                  ),
                }),
              ),
              NI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [13] }),
                      ),
                    }),
                  ),
                }),
              ),
              NL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [34] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [48] }),
                      ),
                    }),
                  ),
                }),
              ),
              NO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/3ZigBD8WTEPcEHAvMWiJGUsv5u4.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [578] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Strim'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              NZ: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [59] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/iscLKFDwQlr0BAgVDBcuRapLiwC.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [273] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Neon TV'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              OM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=OM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              PA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              PE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              PH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [32] }),
                      ),
                    }),
                  ),
                }),
              ),
              PL: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jhMNVBV2UocEGepRkr9oFPD7Gpb.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [505] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Player'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              PT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [43] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [32] }),
                      ),
                    }),
                  ),
                }),
              ),
              PY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                }),
              ),
              QA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=QA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              RO: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [23] }),
                      ),
                    }),
                  ),
                }),
              ),
              RS: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              RU: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/5z8dpQN27kybhn21EVLZcJPpMEo.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [115] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Okko'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              SA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [629] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['OSN+'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [20] }),
                      ),
                    }),
                  ),
                }),
              ),
              SC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              SE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                      ],
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [39] }),
                      ),
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [44] }),
                      ),
                    }),
                  ),
                }),
              ),
              SG: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [31] }),
                      ),
                    }),
                  ),
                }),
              ),
              SI: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [28] }),
                      ),
                    }),
                  ),
                }),
              ),
              SK: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [37] }),
                      ),
                    }),
                  ),
                }),
              ),
              SN: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              SV: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              TC: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TC',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                    }),
                  ),
                }),
              ),
              TD: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TD',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
              TH: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                }),
              ),
              TR: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [29] }),
                      ),
                    }),
                  ),
                }),
              ),
              TT: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                }),
              ),
              TW: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [38] }),
                      ),
                    }),
                  ),
                }),
              ),
              US: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [11] }),
                      ),
                    }),
                  ),
                  buy: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [10] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Amazon Video'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [6] }),
                      ),
                    }),
                  ),
                }),
              ),
              UY: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [3] }),
                      ),
                    }),
                  ),
                }),
              ),
              VE: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [1899] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['HBO Max'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [27] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZA: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZM: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [7] }),
                      ),
                    }),
                  ),
                }),
              ),
              ZW: v.partial(
                v.object({
                  link: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZW',
                      ],
                    }),
                  ),
                  flatrate: v.array(
                    v.object({
                      logo_path: v.optional(
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] }),
                        ),
                      ),
                      provider_id: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [55] }),
                      ),
                      provider_name: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['ShowMax'] })),
                      ),
                      display_priority: v.pipe(
                        v.optional(v.pipe(v.number(), v.integer()), 0),
                        v.metadata({ examples: [0] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        append_to_response: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
      }),
    )
    .output(
      v.object({
        air_date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2011-04-17'] }))),
        crew: v.optional(
          v.array(
            v.object({
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Directing'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Director'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8a219c2956ff6046e77'] })),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [44797] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Directing'] })),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Timothy Van Patten'] })),
              ),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Timothy Van Patten'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.775] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] })),
              ),
            }),
          ),
        ),
        episode_number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        guest_stars: v.optional(
          v.array(
            v.object({
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Benjen Stark'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8b919c2956ff604836a'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [62] }),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [119783] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [6.758] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] })),
              ),
            }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Winter Is Coming'] }))),
        overview: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
              ],
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [63056] }),
        ),
        production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['101'] }))),
        runtime: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [62] }),
        ),
        season_number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        still_path: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })),
        ),
        vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [7.8] })),
        vote_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [286] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        session_id: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        guest_session_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [550] })),
        favorite: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
        rated: v.optional(
          v.object({
            value: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [9] }),
            ),
          }),
        ),
        watchlist: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeEpisodeIdChanges: t.procedure
    .input(
      v.object({
        episode_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['production_code'] })),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['54bd9ed7c3a3686c6b00da66'] }),
                      ),
                      action: v.pipe(v.string(), v.metadata({ examples: ['added'] })),
                      time: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['2015-01-20 00:18:31 UTC'] }),
                      ),
                      value: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        language: v.optional(v.string(), 'en-US'),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        cast: v.optional(
          v.array(
            v.object({
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [22970] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Peter Dinklage'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [30.6] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })),
              ),
              character: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Tyrion Lannister'] })),
              ),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8b219c2956ff6047cd8'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        ),
        crew: v.optional(
          v.array(
            v.object({
              department: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Directing'] }))),
              job: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Director'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8a219c2956ff6046e77'] })),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [44797] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Directing'] })),
              ),
              name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Timothy Van Patten'] })),
              ),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Timothy Van Patten'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.292] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] })),
              ),
            }),
          ),
        ),
        guest_stars: v.optional(
          v.array(
            v.object({
              character: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Benjen Stark'] }))),
              credit_id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5256c8b919c2956ff604836a'] })),
              ),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [62] }),
              ),
              adult: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
              gender: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [119783] }),
              ),
              known_for_department: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Acting'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] }))),
              original_name: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['Joseph Mawle'] })),
              ),
              popularity: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [8.559] })),
              profile_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] })),
              ),
            }),
          ),
        ),
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [63056] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.string(),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [63056] }),
        ),
        imdb_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tt1480055'] }))),
        freebase_mid: v.optional(v.pipe(v.string(), v.metadata({ examples: ['/m/0gmc6ph'] }))),
        freebase_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/en/winter_is_coming'] })),
        ),
        tvdb_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3254641] }),
        ),
        tvrage_id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1065008299] }),
        ),
        wikidata_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2614622'] }))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_image_language: v.optional(v.string()),
        language: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [63056] }),
        ),
        stills: v.optional(
          v.array(
            v.object({
              aspect_ratio: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [1.778] })),
              height: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1080] }),
              ),
              iso_639_1: v.optional(v.any()),
              file_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })),
              ),
              vote_average: v.pipe(v.optional(v.number(), 0), v.metadata({ examples: [5.454] })),
              vote_count: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [3] }),
              ),
              width: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1920] }),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [63056] }),
        ),
        translations: v.optional(
          v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
                iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['ar'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['العربية'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Arabic'] })),
                data: v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    overview: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'خلف باب واسع من الجليد في شمالي وستيروس هناك شيء يحدث. تتلقى عائلة ستارك التي من وينترفيل زيارة من العائلة المالكة، بينما يشكل أمير عائلة تارغارين المنفي تحالفاً جديداً للسيطرة على العرش من جديد.',
                        ],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_video_language: v.optional(v.string()),
        language: v.optional(v.string(), 'en-US'),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [3624] }),
        ),
        results: v.optional(
          v.array(
            v.object({
              iso_639_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
              iso_3166_1: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'] }),
                ),
              ),
              key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['e0Y8KpQpW8c'] }))),
              site: v.optional(v.pipe(v.string(), v.metadata({ examples: ['YouTube'] }))),
              size: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1080] }),
              ),
              type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Recap'] }))),
              official: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
              published_at: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['2015-05-19T16:31:23.000Z'] })),
              ),
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5ce71a920e0a265ac0cfe497'] })),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        RAW_BODY: v.string(),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        status_message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Success.'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      v.object({
        series_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        guest_session_id: v.optional(v.string()),
        session_id: v.optional(v.string()),
        season_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        episode_number: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(
      v.object({
        status_code: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [13] }),
        ),
        status_message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['The item/record was deleted successfully.'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeGroupTvEpisodeGroupId: t.procedure
    .input(v.object({ tv_episode_group_id: v.string() }))
    .output(
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ["Comedians in Cars organized in Netflix's collections."] }),
          ),
        ),
        episode_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [83] }),
        ),
        group_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [6] }),
        ),
        groups: v.optional(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['5acf93efc3a368739a0000a9'] })),
              ),
              name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['First Cup'] }))),
              order: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [1] }),
              ),
              episodes: v.optional(
                v.array(
                  v.object({
                    air_date: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['2015-06-17'] })),
                    ),
                    episode_number: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [3] }),
                    ),
                    id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [1078262] }),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Jim Carrey: We Love Breathing What You're Burning, Baby"],
                        }),
                      ),
                    ),
                    overview: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'Jerry’s full of testosterone as he steps into a ‘76 Lamborghini Countach with Jim Carrey, who’s between a three-week cleanse and a five-day silent retreat. After coffee, it’s off to Carrey’s studio to study a portrait of a gorilla with a machine gun. Wow.',
                          ],
                        }),
                      ),
                    ),
                    production_code: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
                    runtime: v.optional(v.any()),
                    season_number: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [6] }),
                    ),
                    show_id: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [59717] }),
                    ),
                    still_path: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/aOyE420zuFq9zWtEWjIccAiTrzU.jpg'] }),
                      ),
                    ),
                    vote_average: v.pipe(
                      v.optional(v.number(), 0),
                      v.metadata({ examples: [7.4] }),
                    ),
                    vote_count: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [5] }),
                    ),
                    order: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.metadata({ examples: [0] }),
                    ),
                  }),
                ),
              ),
              locked: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
            }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5acf93e60e0a26346d0000ce'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Netflix Collections'] }))),
        network: v.optional(
          v.object({
            id: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 0),
              v.metadata({ examples: [213] }),
            ),
            logo_path: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['/wwemzKWzjKYJFfCeiB57q3r4Bcm.png'] })),
            ),
            name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Netflix'] }))),
            origin_country: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
          }),
        ),
        type: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ examples: [4] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersRegions: t.procedure
    .input(v.object({ language: v.optional(v.string(), 'en-US') }))
    .output(
      v.partial(
        v.object({
          results: v.array(
            v.partial(
              v.object({
                iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['AD'] })),
                english_name: v.pipe(v.string(), v.metadata({ examples: ['Andorra'] })),
                native_name: v.pipe(v.string(), v.metadata({ examples: ['Andorra'] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersMovie: t.procedure
    .input(
      v.object({ language: v.optional(v.string(), 'en-US'), watch_region: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(
            v.object({
              display_priorities: v.optional(
                v.object({
                  CA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  AE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  AR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  AT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  AU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10] }),
                  ),
                  BE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  BO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  BR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  BG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  CH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  CL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  CO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  CR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  CZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  DE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  DK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  EC: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  EE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  EG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  ES: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  FI: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10] }),
                  ),
                  FR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  GB: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  GR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  GT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  HK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  HN: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  HU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  ID: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  IE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  IN: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  IT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  JP: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  LT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  LV: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  MX: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  MY: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  NL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  NO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  NZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  PH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  PT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PY: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  RU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  SA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  SE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  SG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  SK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  TH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  TR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  TW: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  US: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  VE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  ZA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  SI: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [31] }),
                  ),
                  CV: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [13] }),
                  ),
                  GH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [17] }),
                  ),
                  MU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [15] }),
                  ),
                  MZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [16] }),
                  ),
                  UG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [16] }),
                  ),
                  IL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                }),
              ),
              display_priority: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })),
              ),
              provider_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] }))),
              provider_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersTv: t.procedure
    .input(
      v.object({ language: v.optional(v.string(), 'en-US'), watch_region: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          results: v.array(
            v.object({
              display_priorities: v.optional(
                v.object({
                  CA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  AE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  AR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  AT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  AU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10] }),
                  ),
                  BE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  BO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  BR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  BG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  CH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  CL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  CO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  CR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  CZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  DE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  DK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  EC: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  EE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  EG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  ES: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  FI: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [10] }),
                  ),
                  FR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  GB: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  GR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  GT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  HK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  HN: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  HU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  ID: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  IE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  IN: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  IT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  JP: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  LT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  LV: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  MX: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  MY: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  NL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  NO: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  NZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  PH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  PT: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  PY: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  RU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  SA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [1] }),
                  ),
                  SE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [8] }),
                  ),
                  SG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [5] }),
                  ),
                  SK: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [3] }),
                  ),
                  TH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  TR: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [6] }),
                  ),
                  TW: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [7] }),
                  ),
                  US: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  VE: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [4] }),
                  ),
                  ZA: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [2] }),
                  ),
                  SI: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [31] }),
                  ),
                  CV: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [13] }),
                  ),
                  GH: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [17] }),
                  ),
                  MU: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [15] }),
                  ),
                  MZ: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [16] }),
                  ),
                  UG: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [16] }),
                  ),
                  IL: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.metadata({ examples: [28] }),
                  ),
                }),
              ),
              display_priority: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
              logo_path: v.optional(
                v.pipe(v.string(), v.metadata({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })),
              ),
              provider_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Apple TV'] }))),
              provider_id: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 0),
                v.metadata({ examples: [2] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
