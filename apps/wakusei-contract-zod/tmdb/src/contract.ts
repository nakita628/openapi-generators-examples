import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get3Authentication: oc
    .route({
      method: 'GET',
      path: '/3/authentication',
      summary: 'Validate Key',
      description: "Test your API Key to see if it's valid.",
      successDescription: '200',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountId: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}',
      summary: 'Details',
      description: 'Get the public details of an account on TMDB.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        avatar: z
          .object({
            gravatar: z
              .object({
                hash: z
                  .string()
                  .meta({ examples: ['c9e9fc152ee756a900db85757c29815d'] })
                  .exactOptional(),
              })
              .exactOptional(),
            tmdb: z
              .object({
                avatar_path: z
                  .string()
                  .meta({ examples: ['/xy44UvpbTgzs9kWmp4C3fEaCl5h.png'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [548] })
          .exactOptional(),
        iso_639_1: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        iso_3166_1: z
          .string()
          .meta({ examples: ['CA'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Travis Bell'] })
          .exactOptional(),
        include_adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['travisbell'] })
          .exactOptional(),
      }),
    ),
  post3AccountAccountIdFavorite: oc
    .route({
      method: 'POST',
      path: '/3/account/{account_id}/favorite',
      summary: 'Add Favorite',
      description: 'Mark a movie or TV show as a favourite.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  post3AccountAccountIdWatchlist: oc
    .route({
      method: 'POST',
      path: '/3/account/{account_id}/watchlist',
      summary: 'Add To Watchlist',
      description: 'Add a movie or TV show to your watchlist.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdFavoriteMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/favorite/movies',
      summary: 'Favorite Movies',
      description: 'Get a users list of favourite movies.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/se5Hxz7PArQZOG3Nx2bpfOhLhtV.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [28] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [9806] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['The Incredibles'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Bob Parr has given up his superhero days to log in time as an insurance adjuster and raise his three children with his formerly heroic wife in suburbia. But when he receives a mysterious assignment, it's time to get back into costume.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [71.477] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2004-10-27'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Incredibles'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.702] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [16162] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [4] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [80] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdFavoriteTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/favorite/tv',
      summary: 'Favorite TV',
      description: 'Get a users list of favourite TV shows.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1396] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [292.904] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2008-01-20'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.878] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [11548] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [4] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [68] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdLists: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/lists',
      summary: 'Lists',
      description: 'Get a users list of custom lists.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              favorite_count: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [120174] })
                .exactOptional(),
              item_count: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              list_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Test Alpha Sort'] })
                .exactOptional(),
              poster_path: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [2] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [25] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdRatedMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/movies',
      summary: 'Rated Movies',
      description: 'Get a users list of rated movies.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [12] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [120] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['The Lord of the Rings: The Fellowship of the Ring'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator. Along the way, a fellowship is formed to protect the ringbearer and make sure that the ring arrives at its final destination: Mt. Doom, the only place where it can be destroyed.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [84.737] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2001-12-18'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Lord of the Rings: The Fellowship of the Ring'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.396] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [22579] })
                .exactOptional(),
              rating: z
                .int()
                .default(0)
                .meta({ examples: [8] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [47] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [940] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdRatedTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/tv',
      summary: 'Rated TV',
      description: 'Get a users list of rated TV shows.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/2yZXtM2Kky1Sy0kachbDlwybl3y.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [10765] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1705] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Fringe'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'FBI Special Agent Olivia Dunham, brilliant but formerly institutionalized scientist Walter Bishop and his scheming, reluctant son Peter uncover a deadly mystery involving a series of unbelievable events and realize they may be a part of a larger, more disturbing pattern that blurs the line between science fiction and technology.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [151.906] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/sY9hg5dLJ93RJOyKEiu1nAtBRND.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2008-09-09'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Fringe'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.109] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [2050] })
                .exactOptional(),
              rating: z
                .int()
                .default(0)
                .meta({ examples: [9] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [15] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [290] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdRatedTvEpisodes: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/rated/tv/episodes',
      summary: 'Rated TV Episodes',
      description: 'Get a users list of rated TV episodes.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              air_date: z
                .string()
                .meta({ examples: ['2013-10-17'] })
                .exactOptional(),
              episode_number: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [64782] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['The Workplace Proximity'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Amy starts working at Caltech which causes friction with Sheldon. Howard agrees with Sheldon who mentions this to Bernadette causing a big fight for the Wolowitzes.',
                  ],
                })
                .exactOptional(),
              production_code: z
                .string()
                .meta({ examples: ['4X5305'] })
                .exactOptional(),
              runtime: z
                .int()
                .default(0)
                .meta({ examples: [22] })
                .exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [7] })
                .exactOptional(),
              show_id: z
                .int()
                .default(0)
                .meta({ examples: [1418] })
                .exactOptional(),
              still_path: z
                .string()
                .meta({ examples: ['/k8atjbd5gAsntuhbPnFpvnvo0qn.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.242] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [31] })
                .exactOptional(),
              rating: z
                .int()
                .default(0)
                .meta({ examples: [8] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [186] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdWatchlistMovies: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/watchlist/movies',
      summary: 'Watchlist Movies',
      description: 'Get a list of movies added to a users watchlist.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/rgNzvSagnlc32TuMEBa529QFIig.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [878] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [76726] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Chronicle'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Three high school students make an incredible discovery, leading to their developing uncanny powers beyond their understanding. As they learn to control their abilities and use them to their advantage, their lives start to spin out of control, and their darker sides begin to take over.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [37.148] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/xENglsVIIWEEhhB5lgpy33tGcKI.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2012-02-01'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Chronicle'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.822] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [4741] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [34] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [677] })
          .exactOptional(),
      }),
    ),
  get3AccountAccountIdWatchlistTv: oc
    .route({
      method: 'GET',
      path: '/3/account/{account_id}/watchlist/tv',
      summary: 'Watchlist TV',
      description: 'Get a list of TV shows added to a users watchlist.',
      successDescription: '200',
    })
    .input(
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        session_id: z.string().exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/7phlGHRupo38EnuwmkAHdNUqov3.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [35] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [58932] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['The Crazy Ones'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "The Crazy Ones is an American situation comedy series created by David E. Kelley that stars Robin Williams and Sarah Michelle Gellar. The single-camera project premiered on CBS on September 26, 2013, as part of the 2013–14 American television season as a Thursday night 9 pm entry. Bill D'Elia, Dean Lorey, Jason Winer, John Montgomery and Mark Teitelbaum serve as executive producers for 20th Century Fox Television.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [8.939] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/s2e7hTrdmNUaJDf0yDP5b4AHvrD.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2013-09-26'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['The Crazy Ones'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.176] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [94] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [17] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [325] })
          .exactOptional(),
      }),
    ),
  get3AuthenticationGuestSessionNew: oc
    .route({
      method: 'GET',
      path: '/3/authentication/guest_session/new',
      summary: 'Create Guest Session',
      successDescription: '200',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        guest_session_id: z
          .string()
          .meta({ examples: ['1ce82ec1223641636ad4a60b07de3581'] })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({ examples: ['2016-08-27 16:26:40 UTC'] })
          .exactOptional(),
      }),
    ),
  get3AuthenticationTokenNew: oc
    .route({
      method: 'GET',
      path: '/3/authentication/token/new',
      summary: 'Create Request Token',
      successDescription: '200',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({ examples: ['2016-08-26 17:04:39 UTC'] })
          .exactOptional(),
        request_token: z
          .string()
          .meta({ examples: ['ff5c7eeb5a8870efe3cd7fc5c282cffd26800ecd'] })
          .exactOptional(),
      }),
    ),
  post3AuthenticationSessionNew: oc
    .route({
      method: 'POST',
      path: '/3/authentication/session/new',
      summary: 'Create Session',
      successDescription: '200',
    })
    .input(z.object({ RAW_BODY: z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        session_id: z
          .string()
          .meta({ examples: ['79191836ddaa0da3df76a5ffef6f07ad6ab0c641'] })
          .exactOptional(),
      }),
    ),
  post3AuthenticationSessionConvert4: oc
    .route({
      method: 'POST',
      path: '/3/authentication/session/convert/4',
      summary: 'Create Session (from v4 token)',
      successDescription: '200',
    })
    .input(z.object({ RAW_BODY: z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        session_id: z
          .string()
          .meta({ examples: ['2629f70fb498edc263a0adb99118ac41f0053e8c'] })
          .exactOptional(),
      }),
    ),
  post3AuthenticationTokenValidateWithLogin: oc
    .route({
      method: 'POST',
      path: '/3/authentication/token/validate_with_login',
      summary: 'Create Session (with login)',
      description:
        'This method allows an application to validate a request token by entering a username and password.',
      successDescription: '200',
    })
    .input(z.object({ RAW_BODY: z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({ examples: ['2018-07-24 04:10:26 UTC'] })
          .exactOptional(),
        request_token: z
          .string()
          .meta({ examples: ['1531f1a558c8357ce8990cf887ff196e8f5402ec'] })
          .exactOptional(),
      }),
    ),
  delete3AuthenticationSession: oc
    .route({
      method: 'DELETE',
      path: '/3/authentication/session',
      summary: 'Delete Session',
      successDescription: '200',
    })
    .input(z.object({ RAW_BODY: z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  get3CertificationMovieList: oc
    .route({
      method: 'GET',
      path: '/3/certification/movie/list',
      summary: 'Movie Certifications',
      description:
        'Get an up to date list of the officially supported movie certifications on TMDB.',
      successDescription: '200',
    })
    .output(
      z.object({
        certifications: z
          .object({
            AU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['E'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Exempt from classification. Films that are exempt from classification must not contain contentious material (i.e. material that would ordinarily be rated M or higher).',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            BG: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['D'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Prohibited for persons under 16.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            BR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['14'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Not recommended for minors under fourteen. More violent material, stronger sex references and/or nudity.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            CA: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            'CA-QC': z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            DE: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['12'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Children 12 or older admitted, children between 6 and 11 only when accompanied by parent or a legal guardian.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            DK: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ES: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['A'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['General admission.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            FI: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['K-16'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Over 16 years.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            FR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['TP'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Valid for all audiences.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            GB: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['15'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Only those over 15 years are admitted. Nobody younger than 15 can rent or buy a 15-rated VHS, DVD, Blu-ray Disc, UMD or game, or watch a film in the cinema with this rating. Films under this category can contain adult themes, hard drugs, frequent strong language and limited use of very strong language, strong violence and strong sex references, and nudity without graphic detail. Sexual activity may be portrayed but without any strong detail. Sexual violence may be shown if discreet and justified by context.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            HU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['6'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Not recommended below age of 6.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IN: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Unrestricted Public Exhibition throughout India, suitable for all age groups. Films under this category should not upset children over 4. Such films may contain educational, social or family-oriented themes. Films under this category may also contain fantasy violence and/or mild bad language.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            LT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MY: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NL: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['AL'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NO: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['6'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: ['6 years (no restriction for children accompanied by an adult).'],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NZ: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for general audiences.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PH: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Públicos'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'For all the public (especially designed for children under 3 years of age).',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            RU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['6+'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: ['(For children above 6) – Unsuitable for children under 6.'],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SE: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['11'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Children over the age of 7, who are accompanied by an adult, are admitted to films that have been passed for children from the age of 11.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            US: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['R'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Under 17 requires accompanying parent or adult guardian 21 or older. The parent/guardian is required to stay with the child under 17 through the entire movie, even if the parent gives the child/teenager permission to see the film alone. These films may contain strong profanity, graphic sexuality, nudity, strong violence, horror, gore, and strong drug use. A movie rated R for profanity often has more severe or frequent language than the PG-13 rating would permit. An R-rated movie may have more blood, gore, drug use, nudity, or graphic sexuality than a PG-13 movie would admit.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            KR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['All'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Film suitable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SK: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['General audience.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TH: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['P'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Educational.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MX: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['AA'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Informative-only rating: Understandable for children under 7 years.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ID: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['SU'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Genel İzleyici Kitlesi'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['General audience.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            AR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['ATP'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['For all public.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            GR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['K'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No restrictions.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TW: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['0+'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Viewing is permitted for audiences of all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ZA: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['A'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for all.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SG: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IE: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Suitable for children of school going age (note: children can be enrolled in school from the age of 4).',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            JP: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['General, suitable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            VI: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All ages admitted.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            CH: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['0'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IL: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['All'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            HK: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['I'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MO: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['A'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            LV: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            LU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['EA'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  get3CertificationTvList: oc
    .route({
      method: 'GET',
      path: '/3/certification/tv/list',
      summary: 'TV Certifications',
      successDescription: '200',
    })
    .output(
      z.object({
        certifications: z
          .object({
            AU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['P'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Programming is intended for younger children 2–11; commercial stations must show at least 30 minutes of P-rated content each weekday and weekends at all times. No advertisements may be shown during P-rated programs.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            BR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['14'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Content suitable for viewers over the age of 14.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            CA: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Exempt'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Shows which are exempt from ratings (such as news and sports programming) will not display an on-screen rating at all.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            'CA-QC': z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['18+'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Only to be viewed by adults and may contain extreme violence and graphic sexual content. It is mostly used for 18+ movies and pornography.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            DE: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['0'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Can be aired at any time.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ES: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            FR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            GB: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'The U symbol stands for Universal. A U film should be suitable for audiences aged four years and over.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            HU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Unrated'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Without age restriction.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            KR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Exempt'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'This rating is only for knowledge based game shows; lifestyle shows; documentary shows; news; current topic discussion shows; education/culture shows; sports that excludes MMA or other violent sports; and other programs that Korea Communications Standards Commission recognizes.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            LT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['S'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Intended for adult viewers from the age of 18 (corresponding to the age-appropriate index N-18) and broadcast between 23 (11pm) and 6 (6am) hours; Limited to minors and intended for adult audiences.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NL: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PH: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['12AP'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Acompanhamento Parental (may not be suitable for children under 12, parental guidance advised).',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            RU: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['16+'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Only teens the age of 16 or older can watch.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SK: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No rating information.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TH: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['ส'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Sor - Educational movies which the public should be encouraged to see.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            US: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['TV-MA'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'This program is specifically designed to be viewed by adults and therefore may be unsuitable for children under 17.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IT: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['T'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All ages admitted.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            FI: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['S'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Allowed at all times.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MY: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['No age limit. Can be broadcast anytime.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NZ: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Approved for general viewing.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            NO: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['A'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Allowed at all times.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            BG: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Unrated'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Can be viewed for each age.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MX: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['AA'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Aimed at children (can be broadcast anytime).'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IN: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['U'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Viewable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            DK: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['A'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for a general audience.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SE: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Btl'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ID: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['SU'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for general audiences over the age of 2 years.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['Genel İzleyici'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['General audience. Suitable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            AR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['ATP'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for all audiences.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PL: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['0'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Positive or neutral view of the world, little to no violence, non-sexual love, and no sexual content.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            MA: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['All audiences.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            GR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['K'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for all ages.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            IL: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['E'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'Exempt from classification. This rating is usually applied to live broadcasts.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            TW: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['0+'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: ['Suitable for watching by general audiences.'] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            ZA: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['All'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({
                      examples: [
                        'This is a programme/film that does not contain any obscenity, and is suitable for family viewing. A logo must be displayed in the corner of the screen for 30 seconds after each commercial break.',
                      ],
                    })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            SG: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['G'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            PR: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            VI: z
              .array(
                z.object({
                  certification: z
                    .string()
                    .meta({ examples: ['NR'] })
                    .exactOptional(),
                  meaning: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  order: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  get3MovieChanges: oc
    .route({
      method: 'GET',
      path: '/3/movie/changes',
      summary: 'Movie List',
      description:
        'Get a list of all of the movie ids that have been changed in the past 24 hours.',
      successDescription: '200',
    })
    .input(
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [1120293] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [3] })
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [57] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [5700] })
          .exactOptional(),
      }),
    ),
  get3PersonChanges: oc
    .route({
      method: 'GET',
      path: '/3/person/changes',
      summary: 'People List',
      successDescription: '200',
    })
    .input(
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [4037513] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [53] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [5292] })
          .exactOptional(),
      }),
    ),
  get3TvChanges: oc
    .route({ method: 'GET', path: '/3/tv/changes', summary: 'TV List', successDescription: '200' })
    .input(
      z.object({
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [225591] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [18] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1763] })
          .exactOptional(),
      }),
    ),
  get3CollectionCollectionId: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}',
      summary: 'Details',
      description: 'Get collection details by ID.',
      successDescription: '200',
    })
    .input(
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Star Wars Collection'] })
          .exactOptional(),
        original_language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        original_name: z
          .string()
          .meta({ examples: ['Star Wars Collection'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({
            examples: [
              'An epic space-opera theatrical film series, which depicts the adventures of various characters "a long time ago in a galaxy far, far away…."',
            ],
          })
          .exactOptional(),
        poster_path: z
          .string()
          .meta({ examples: ['/22dj38IckjzEEUZwN1tPU5VJ1qq.jpg'] })
          .exactOptional(),
        backdrop_path: z
          .string()
          .meta({ examples: ['/4z9ijhgEthfRHShoOvMaBlpciXS.jpg'] })
          .exactOptional(),
        parts: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [11] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Star Wars'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Star Wars'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [12] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [15.8557] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1977-05-25'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.205] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [21522] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3CollectionCollectionIdImages: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a collection.',
      successDescription: '200',
    })
    .input(
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        backdrops: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [1.778] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [1080] })
                .exactOptional(),
              iso_639_1: z.any().exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/d8duYyyC9J5T825Hg7grmaabfxQ.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.464] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [30] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1920] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        posters: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.667] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [3000] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/r8Ph5MYXL04Qzu4QBbq2KjqwtkQ.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.516] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [14] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [2000] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3CollectionCollectionIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/collection/{collection_id}/translations',
      summary: 'Translations',
      successDescription: '200',
    })
    .input(
      z.object({
        collection_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['AE'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['ar'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['العربية'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Arabic'] })
                .exactOptional(),
              data: z
                .object({
                  title: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  homepage: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3CompanyCompanyId: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}',
      summary: 'Details',
      description: 'Get the company details by ID.',
      successDescription: '200',
    })
    .input(
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        description: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        headquarters: z
          .string()
          .meta({ examples: ['San Francisco, California'] })
          .exactOptional(),
        homepage: z
          .string()
          .meta({ examples: ['https://www.lucasfilm.com'] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        logo_path: z
          .string()
          .meta({ examples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Lucasfilm Ltd.'] })
          .exactOptional(),
        origin_country: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        parent_company: z.any().exactOptional(),
      }),
    ),
  get3CompanyCompanyIdAlternativeNames: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}/alternative_names',
      summary: 'Alternative Names',
      description: 'Get the company details by ID.',
      successDescription: '200',
    })
    .input(
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['루카스필름'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3CompanyCompanyIdImages: oc
    .route({
      method: 'GET',
      path: '/3/company/{company_id}/images',
      summary: 'Images',
      description: 'Get the company logos by id.',
      successDescription: '200',
    })
    .input(
      z.object({
        company_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        logos: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [2.97979797979798] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [99] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5aa080d6c3a3683fea00011e'] })
                .exactOptional(),
              file_type: z
                .string()
                .meta({ examples: ['.svg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.384] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [295] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3Configuration: oc
    .route({
      method: 'GET',
      path: '/3/configuration',
      summary: 'Details',
      description: 'Query the API configuration details.',
      successDescription: '200',
    })
    .output(
      z.object({
        images: z
          .object({
            base_url: z
              .string()
              .meta({ examples: ['http://image.tmdb.org/t/p/'] })
              .exactOptional(),
            secure_base_url: z
              .string()
              .meta({ examples: ['https://image.tmdb.org/t/p/'] })
              .exactOptional(),
            backdrop_sizes: z.array(z.string().meta({ examples: ['w300'] })).exactOptional(),
            logo_sizes: z.array(z.string().meta({ examples: ['w45'] })).exactOptional(),
            poster_sizes: z.array(z.string().meta({ examples: ['w92'] })).exactOptional(),
            profile_sizes: z.array(z.string().meta({ examples: ['w45'] })).exactOptional(),
            still_sizes: z.array(z.string().meta({ examples: ['w92'] })).exactOptional(),
          })
          .exactOptional(),
        change_keys: z.array(z.string().meta({ examples: ['adult'] })).exactOptional(),
      }),
    ),
  get3ConfigurationCountries: oc
    .route({
      method: 'GET',
      path: '/3/configuration/countries',
      summary: 'Countries',
      description: 'Get the list of countries (ISO 3166-1 tags) used throughout TMDB.',
      successDescription: '200',
    })
    .input(z.object({ language: z.string().default('en-US').exactOptional() }))
    .output(
      z.array(
        z.object({
          iso_3166_1: z
            .string()
            .meta({ examples: ['AD'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['Andorra'] })
            .exactOptional(),
          native_name: z
            .string()
            .meta({ examples: ['Andorra'] })
            .exactOptional(),
        }),
      ),
    ),
  get3ConfigurationJobs: oc
    .route({
      method: 'GET',
      path: '/3/configuration/jobs',
      summary: 'Jobs',
      description: 'Get the list of the jobs and departments we use on TMDB.',
      successDescription: '200',
    })
    .output(
      z.array(
        z.object({
          department: z
            .string()
            .meta({ examples: ['Production'] })
            .exactOptional(),
          jobs: z.array(z.string().meta({ examples: ['Casting'] })).exactOptional(),
        }),
      ),
    ),
  get3ConfigurationLanguages: oc
    .route({
      method: 'GET',
      path: '/3/configuration/languages',
      summary: 'Languages',
      description: 'Get the list of languages (ISO 639-1 tags) used throughout TMDB.',
      successDescription: '200',
    })
    .output(
      z.array(
        z.object({
          iso_639_1: z
            .string()
            .meta({ examples: ['bi'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['Bislama'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
        }),
      ),
    ),
  get3ConfigurationPrimaryTranslations: oc
    .route({
      method: 'GET',
      path: '/3/configuration/primary_translations',
      summary: 'Primary Translations',
      description: 'Get a list of the officially supported translations on TMDB.',
      successDescription: '200',
    })
    .output(z.array(z.string().meta({ examples: ['af-ZA'] }))),
  get3ConfigurationTimezones: oc
    .route({
      method: 'GET',
      path: '/3/configuration/timezones',
      summary: 'Timezones',
      description: 'Get the list of timezones used throughout TMDB.',
      successDescription: '200',
    })
    .output(
      z.array(
        z.object({
          iso_3166_1: z
            .string()
            .meta({ examples: ['AD'] })
            .exactOptional(),
          zones: z.array(z.string().meta({ examples: ['Europe/Andorra'] })).exactOptional(),
        }),
      ),
    ),
  get3CreditCreditId: oc
    .route({
      method: 'GET',
      path: '/3/credit/{credit_id}',
      summary: 'Details',
      description: 'Get a movie or TV credit details by ID.',
      successDescription: '200',
    })
    .input(
      z.object({ credit_id: z.string(), language: z.string().default('en-US').exactOptional() }),
    )
    .output(
      z.object({
        credit_type: z
          .string()
          .meta({ examples: ['cast'] })
          .exactOptional(),
        department: z
          .string()
          .meta({ examples: ['Acting'] })
          .exactOptional(),
        job: z
          .string()
          .meta({ examples: ['Actor'] })
          .exactOptional(),
        media: z
          .object({
            adult: z
              .boolean()
              .default(true)
              .meta({ examples: [false] })
              .exactOptional(),
            backdrop_path: z
              .string()
              .meta({ examples: ['/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg'] })
              .exactOptional(),
            id: z
              .int()
              .default(0)
              .meta({ examples: [100088] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['The Last of Us'] })
              .exactOptional(),
            original_language: z
              .string()
              .meta({ examples: ['en'] })
              .exactOptional(),
            original_name: z
              .string()
              .meta({ examples: ['The Last of Us'] })
              .exactOptional(),
            overview: z
              .string()
              .meta({
                examples: [
                  'Zwanzig Jahre nachdem die moderne Zivilisation zerstört wurde. – Joel, ein abgehärteter Überlebender, wird angeheuert, um Ellie, ein 14-jähriges Mädchen, aus einer bedrückenden Quarantänezone zu schmuggeln. Was als kleiner Job beginnt, wird bald zu einer brutalen, herzzerreißenden Reise, bei der die beiden die USA durchqueren müssen und aufeinander angewiesen sind, um zu überleben.',
                ],
              })
              .exactOptional(),
            poster_path: z
              .string()
              .meta({ examples: ['/igwIPNClQpGVzb61QlGqcpT5zUy.jpg'] })
              .exactOptional(),
            media_type: z
              .string()
              .meta({ examples: ['tv'] })
              .exactOptional(),
            genre_ids: z
              .array(
                z
                  .int()
                  .default(0)
                  .meta({ examples: [18] }),
              )
              .exactOptional(),
            popularity: z
              .number()
              .default(0)
              .meta({ examples: [898.378] })
              .exactOptional(),
            first_air_date: z
              .string()
              .meta({ examples: ['2023-01-15'] })
              .exactOptional(),
            vote_average: z
              .number()
              .default(0)
              .meta({ examples: [8.749] })
              .exactOptional(),
            vote_count: z
              .int()
              .default(0)
              .meta({ examples: [3341] })
              .exactOptional(),
            origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
            character: z
              .string()
              .meta({ examples: ['Joel Miller'] })
              .exactOptional(),
            episodes: z.array(z.any()).exactOptional(),
            seasons: z
              .array(
                z.object({
                  air_date: z
                    .string()
                    .meta({ examples: ['2023-01-15'] })
                    .exactOptional(),
                  episode_count: z
                    .int()
                    .default(0)
                    .meta({ examples: [9] })
                    .exactOptional(),
                  id: z
                    .int()
                    .default(0)
                    .meta({ examples: [144593] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Staffel 1'] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'Die 1. Staffel der Endzeit-Horrorserie The Last of Us feierte ihre Premiere am 15. Januar 2023 bei HBO. In Staffel 1 beginnt für den Überlebenden Joel und das Mädchen Ellie eine Reise durch das postapokalyptische Amerika, in dem Plünderer und mutierte Wesen ihnen nach dem Leben trachten.',
                      ],
                    })
                    .exactOptional(),
                  poster_path: z
                    .string()
                    .meta({ examples: ['/aUQKIpZZ31KWbpdHMCmaV76u78T.jpg'] })
                    .exactOptional(),
                  season_number: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  show_id: z
                    .int()
                    .default(0)
                    .meta({ examples: [100088] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        media_type: z
          .string()
          .meta({ examples: ['tv'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['6024a814c0ae36003d59cc3c'] })
          .exactOptional(),
        person: z
          .object({
            adult: z
              .boolean()
              .default(true)
              .meta({ examples: [false] })
              .exactOptional(),
            id: z
              .int()
              .default(0)
              .meta({ examples: [1253360] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Pedro Pascal'] })
              .exactOptional(),
            original_name: z
              .string()
              .meta({ examples: ['Pedro Pascal'] })
              .exactOptional(),
            media_type: z
              .string()
              .meta({ examples: ['person'] })
              .exactOptional(),
            popularity: z
              .number()
              .default(0)
              .meta({ examples: [106.095] })
              .exactOptional(),
            gender: z
              .int()
              .default(0)
              .meta({ examples: [2] })
              .exactOptional(),
            known_for_department: z
              .string()
              .meta({ examples: ['Acting'] })
              .exactOptional(),
            profile_path: z
              .string()
              .meta({ examples: ['/dBOrm29cr7NUrjiDQMTtrTyDpfy.jpg'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  get3DiscoverMovie: oc
    .route({
      method: 'GET',
      path: '/3/discover/movie',
      summary: 'Movie',
      description: 'Find movies using over 30 filters and sort options.',
      successDescription: '200',
    })
    .input(
      z.object({
        certification: z.string().exactOptional(),
        'certification.gte': z.string().exactOptional(),
        'certification.lte': z.string().exactOptional(),
        certification_country: z.string().exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        include_video: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        primary_release_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'primary_release_date.gte': z.iso.date().exactOptional(),
        'primary_release_date.lte': z.iso.date().exactOptional(),
        region: z.string().exactOptional(),
        'release_date.gte': z.iso.date().exactOptional(),
        'release_date.lte': z.iso.date().exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('popularity.desc')
          .exactOptional(),
        'vote_average.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_average.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        watch_region: z.string().exactOptional(),
        with_cast: z.string().exactOptional(),
        with_companies: z.string().exactOptional(),
        with_crew: z.string().exactOptional(),
        with_genres: z.string().exactOptional(),
        with_keywords: z.string().exactOptional(),
        with_origin_country: z.string().exactOptional(),
        with_original_language: z.string().exactOptional(),
        with_people: z.string().exactOptional(),
        with_release_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_watch_monetization_types: z.string().exactOptional(),
        with_watch_providers: z.string().exactOptional(),
        without_companies: z.string().exactOptional(),
        without_genres: z.string().exactOptional(),
        without_keywords: z.string().exactOptional(),
        without_watch_providers: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [28] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [640146] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [9272.643] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-02-15'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1856] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [38020] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [760385] })
          .exactOptional(),
      }),
    ),
  get3DiscoverTv: oc
    .route({
      method: 'GET',
      path: '/3/discover/tv',
      summary: 'TV',
      description: 'Find TV shows using over 30 filters and sort options.',
      successDescription: '200',
    })
    .input(
      z.object({
        'air_date.gte': z.iso.date().exactOptional(),
        'air_date.lte': z.iso.date().exactOptional(),
        first_air_date_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'first_air_date.gte': z.iso.date().exactOptional(),
        'first_air_date.lte': z.iso.date().exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        include_null_first_air_dates: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        screened_theatrically: z.stringbool().exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('popularity.desc')
          .exactOptional(),
        timezone: z.string().exactOptional(),
        'vote_average.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_average.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'vote_count.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        watch_region: z.string().exactOptional(),
        with_companies: z.string().exactOptional(),
        with_genres: z.string().exactOptional(),
        with_keywords: z.string().exactOptional(),
        with_networks: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_origin_country: z.string().exactOptional(),
        with_original_language: z.string().exactOptional(),
        'with_runtime.gte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'with_runtime.lte': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        with_status: z.string().exactOptional(),
        with_watch_monetization_types: z.string().exactOptional(),
        with_watch_providers: z.string().exactOptional(),
        without_companies: z.string().exactOptional(),
        without_genres: z.string().exactOptional(),
        without_keywords: z.string().exactOptional(),
        without_watch_providers: z.string().exactOptional(),
        with_type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              backdrop_path: z
                .string()
                .meta({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2023-01-23'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [9648] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [202250] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['PH'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['tl'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [2684.061] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ujlkQtHAVShWyWTloGU2Vh5Jbo9.jpg'] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [7414] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [148265] })
          .exactOptional(),
      }),
    ),
  get3FindExternalId: oc
    .route({
      method: 'GET',
      path: '/3/find/{external_id}',
      summary: 'Find By ID',
      description: "Find data by external ID's.",
      successDescription: '200',
    })
    .input(
      z.object({
        external_id: z.string(),
        external_source: z.enum([
          'imdb_id',
          'facebook_id',
          'instagram_id',
          'tvdb_id',
          'tiktok_id',
          'twitter_id',
          'wikidata_id',
          'youtube_id',
        ]),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        movie_results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [934433] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [27] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [853.917] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-03-08'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.388] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [708] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        person_results: z.array(z.any()).exactOptional(),
        tv_results: z.array(z.any()).exactOptional(),
        tv_episode_results: z.array(z.any()).exactOptional(),
        tv_season_results: z.array(z.any()).exactOptional(),
      }),
    ),
  get3GenreMovieList: oc
    .route({
      method: 'GET',
      path: '/3/genre/movie/list',
      summary: 'Movie List',
      description: 'Get the list of official genres for movies.',
      successDescription: '200',
    })
    .input(z.object({ language: z.string().default('en').exactOptional() }))
    .output(
      z.object({
        genres: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [28] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Action'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3GenreTvList: oc
    .route({
      method: 'GET',
      path: '/3/genre/tv/list',
      summary: 'TV List',
      description: 'Get the list of official genres for TV shows.',
      successDescription: '200',
    })
    .input(z.object({ language: z.string().default('en').exactOptional() }))
    .output(
      z.object({
        genres: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [10759] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Action & Adventure'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3GuestSessionGuestSessionIdRatedMovies: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/movies',
      summary: 'Rated Movies',
      description: 'Get the rated movies for a guest session.',
      successDescription: '200',
    })
    .input(
      z.object({
        guest_session_id: z.string(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/ikR2qy9xJCHX7M8i5rcvuNfdYXs.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [16] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Dancer in the Dark'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Selma, a Czech immigrant on the verge of blindness, struggles to make ends meet for herself and her son, who has inherited the same genetic disorder and will suffer the same fate without an expensive operation. When life gets too difficult, Selma learns to cope through her love of musicals, escaping life's troubles - even if just for a moment - by dreaming up little numbers to the rhythmic beats of her surroundings.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [14.684] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/8Wdd3fQfbbQeoSfWpHrDfaFNhBU.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2000-06-30'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Dancer in the Dark'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.885] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1549] })
                .exactOptional(),
              rating: z
                .number()
                .default(0)
                .meta({ examples: [8.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3GuestSessionGuestSessionIdRatedTv: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/tv',
      summary: 'Rated TV',
      description: 'Get the rated TV shows for a guest session.',
      successDescription: '200',
    })
    .input(
      z.object({
        guest_session_id: z.string(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [10765] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1399] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Game of Thrones'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [404.299] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2011-04-17'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Game of Thrones'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.436] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [21025] })
                .exactOptional(),
              rating: z
                .number()
                .default(0)
                .meta({ examples: [8.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3GuestSessionGuestSessionIdRatedTvEpisodes: oc
    .route({
      method: 'GET',
      path: '/3/guest_session/{guest_session_id}/rated/tv/episodes',
      summary: 'Rated TV Episodes',
      description: 'Get the rated TV episodes for a guest session.',
      successDescription: '200',
    })
    .input(
      z.object({
        guest_session_id: z.string(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        sort_by: z
          .enum(['created_at.asc', 'created_at.desc'])
          .default('created_at.asc')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              air_date: z
                .string()
                .meta({ examples: ['2011-04-17'] })
                .exactOptional(),
              episode_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [63056] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Winter Is Coming'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                  ],
                })
                .exactOptional(),
              production_code: z
                .string()
                .meta({ examples: ['101'] })
                .exactOptional(),
              runtime: z
                .int()
                .default(0)
                .meta({ examples: [62] })
                .exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              show_id: z
                .int()
                .default(0)
                .meta({ examples: [1399] })
                .exactOptional(),
              still_path: z
                .string()
                .meta({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.843] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [286] })
                .exactOptional(),
              rating: z
                .number()
                .default(0)
                .meta({ examples: [8.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3KeywordKeywordId: oc
    .route({
      method: 'GET',
      path: '/3/keyword/{keyword_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      z.object({
        keyword_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1701] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['hero'] })
          .exactOptional(),
      }),
    ),
  get3KeywordKeywordIdMovies: oc
    .route({
      method: 'GET',
      path: '/3/keyword/{keyword_id}/movies',
      summary: 'Movies',
      successDescription: '200',
    })
    .input(
      z.object({
        keyword_id: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1701] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/3CxUndGhUcZdt1Zggjdb2HkLLQX.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [28] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [640146] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Das Superhelden-Duo Scott Lang und Hope Van Dyne erkundet zusammen mit Hopes Eltern Hank Pym und Janet Van Dyne das Quantenreich, interagiert mit seltsamen neuen Kreaturen und begibt sich auf ein Abenteuer, das sie über die Grenzen dessen hinaustreiben wird, was sie für möglich gehalten haben.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [9200.005] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/nA5otwVxAfpBP4PVgeuBk3qHcLY.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-02-15'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [2079] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [11] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [211] })
          .exactOptional(),
      }),
    ),
  post3ListListIdAddItem: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/add_item',
      summary: 'Add Movie',
      description: 'Add a movie to a list.',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string(),
        RAW_BODY: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [12] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was updated successfully.'] })
          .exactOptional(),
      }),
    ),
  get3ListListIdItemStatus: oc
    .route({
      method: 'GET',
      path: '/3/list/{list_id}/item_status',
      summary: 'Check Item Status',
      description: 'Use this method to check if an item has already been added to the list.',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        movie_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        item_present: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  post3ListListIdClear: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/clear',
      summary: 'Clear',
      description: 'Clear all items from a list.',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string(),
        confirm: z.stringbool().default(false),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [12] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was updated successfully.'] })
          .exactOptional(),
      }),
    ),
  post3List: oc
    .route({ method: 'POST', path: '/3/list', summary: 'Create', successDescription: '200' })
    .input(z.object({ session_id: z.string(), RAW_BODY: z.string() }))
    .output(
      z.object({
        status_message: z
          .string()
          .meta({ examples: ['The item/record was created successfully.'] })
          .exactOptional(),
        success: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        list_id: z
          .int()
          .default(0)
          .meta({ examples: [5861] })
          .exactOptional(),
      }),
    ),
  get3ListListId: oc
    .route({
      method: 'GET',
      path: '/3/list/{list_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        created_by: z
          .string()
          .meta({ examples: ['travisbell'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'The idea behind this list is to collect the live action comic book movies from within the Marvel franchise.',
            ],
          })
          .exactOptional(),
        favorite_count: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        items: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [28] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [634649] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Spider-Man: No Way Home'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Peter Parker ist demaskiert und kann sein normales Leben nicht mehr von den hohen Einsätzen als Superheld trennen. Als er Doctor Strange um Hilfe bittet, wird die Lage noch gefährlicher und er muss entdecken, was es wirklich bedeutet, Spider-Man zu sein.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [398.217] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/iNKf4D0AzOj9GLq8ZyG3WZaqibL.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2021-12-15'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Spider-Man: No Way Home'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [8] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [17267] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        item_count: z
          .int()
          .default(0)
          .meta({ examples: [59] })
          .exactOptional(),
        iso_639_1: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['The Marvel Universe'] })
          .exactOptional(),
        poster_path: z
          .string()
          .meta({ examples: ['/coJVIUEOToAEGViuhclM7pXC75R.jpg'] })
          .exactOptional(),
      }),
    ),
  delete3ListListId: oc
    .route({
      method: 'DELETE',
      path: '/3/list/{list_id}',
      summary: 'Delete',
      description: 'Delete a list.',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [12] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was updated successfully.'] })
          .exactOptional(),
      }),
    ),
  post3ListListIdRemoveItem: oc
    .route({
      method: 'POST',
      path: '/3/list/{list_id}/remove_item',
      summary: 'Remove Movie',
      description: 'Remove a movie from a list.',
      successDescription: '200',
    })
    .input(
      z.object({
        list_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [13] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was deleted successfully.'] })
          .exactOptional(),
      }),
    ),
  get3MovieNowPlaying: oc
    .route({
      method: 'GET',
      path: '/3/movie/now_playing',
      summary: 'Now Playing',
      description: 'Get a list of movies that are currently in theatres.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        dates: z
          .object({
            maximum: z
              .string()
              .meta({ examples: ['2023-05-03'] })
              .exactOptional(),
            minimum: z
              .string()
              .meta({ examples: ['2023-03-16'] })
              .exactOptional(),
          })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/iJQIbOPm81fPEGKt5BPuZmfnA54.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [16] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [502356] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['The Super Mario Bros. Movie'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [6572.614] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-04-05'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Super Mario Bros. Movie'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1456] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [87] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1734] })
          .exactOptional(),
      }),
    ),
  get3MoviePopular: oc
    .route({
      method: 'GET',
      path: '/3/movie/popular',
      summary: 'Popular',
      description: 'Get a list of movies ordered by popularity.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/gMJngTNfaqCSCqGD4y8lVMZXKDn.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [28] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [640146] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [8567.865] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-02-15'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Ant-Man and the Wasp: Quantumania'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1886] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [38029] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [760569] })
          .exactOptional(),
      }),
    ),
  get3MovieTopRated: oc
    .route({
      method: 'GET',
      path: '/3/movie/top_rated',
      summary: 'Top Rated',
      description: 'Get a list of movies ordered by rating.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/tmU7GeKVybMWFButWEGl2M4GeiP.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [238] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['The Godfather'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [100.932] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/3bhkrj58Vtu7enYsRolD1fZdja1.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1972-03-14'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Godfather'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.7] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [17806] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [552] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [11032] })
          .exactOptional(),
      }),
    ),
  get3MovieUpcoming: oc
    .route({
      method: 'GET',
      path: '/3/movie/upcoming',
      summary: 'Upcoming',
      description: 'Get a list of movies that are being released soon.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        dates: z
          .object({
            maximum: z
              .string()
              .meta({ examples: ['2023-05-23'] })
              .exactOptional(),
            minimum: z
              .string()
              .meta({ examples: ['2023-05-04'] })
              .exactOptional(),
          })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/7bWxAsNPv9CXHOhZbJVlj2KxgfP.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [27] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [713704] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Evil Dead Rise'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Two sisters find an ancient vinyl that gives birth to bloodthirsty demons that run amok in a Los Angeles apartment building and thrusts them into a primal battle for survival as they face the most nightmarish version of family imaginable.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [1696.367] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-04-12'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Evil Dead Rise'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [7] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [207] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [19] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [369] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieId: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}',
      summary: 'Details',
      description: 'Get the top level details of a movie by ID.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        adult: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        backdrop_path: z
          .string()
          .meta({ examples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'] })
          .exactOptional(),
        belongs_to_collection: z
          .object({
            id: z
              .int()
              .default(0)
              .meta({ examples: [10] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Star Wars Collection'] })
              .exactOptional(),
            poster_path: z
              .string()
              .meta({ examples: ['/pWVLFh4OuejTpUaDQbB1C4zoS2p.jpg'] })
              .exactOptional(),
            backdrop_path: z
              .string()
              .meta({ examples: ['/iY2ujEY2m68OTTlPFTiHub9joHS.jpg'] })
              .exactOptional(),
          })
          .exactOptional(),
        budget: z
          .int()
          .default(0)
          .meta({ examples: [11000000] })
          .exactOptional(),
        genres: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [12] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Adventure'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        homepage: z
          .string()
          .meta({ examples: ['http://www.starwars.com/films/star-wars-episode-iv-a-new-hope'] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [11] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['tt0076759'] })
          .exactOptional(),
        origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
        original_language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        original_title: z
          .string()
          .meta({ examples: ['Star Wars'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({
            examples: [
              'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
            ],
          })
          .exactOptional(),
        popularity: z
          .number()
          .default(0)
          .meta({ examples: [20.6912] })
          .exactOptional(),
        poster_path: z
          .string()
          .meta({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })
          .exactOptional(),
        production_companies: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/tlVSws0RvvtPBwViUyOFAO0vcQS.png'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Lucasfilm Ltd.'] })
                .exactOptional(),
              origin_country: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        production_countries: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['United States of America'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        release_date: z
          .string()
          .meta({ examples: ['1977-05-25'] })
          .exactOptional(),
        revenue: z
          .int()
          .default(0)
          .meta({ examples: [775398007] })
          .exactOptional(),
        runtime: z
          .int()
          .default(0)
          .meta({ examples: [121] })
          .exactOptional(),
        spoken_languages: z
          .array(
            z.object({
              english_name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['Released'] })
          .exactOptional(),
        tagline: z
          .string()
          .meta({ examples: ['A long time ago in a galaxy far, far away...'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Star Wars'] })
          .exactOptional(),
        video: z
          .boolean()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
        vote_average: z
          .number()
          .default(0)
          .meta({ examples: [8.2] })
          .exactOptional(),
        vote_count: z
          .int()
          .default(0)
          .meta({ examples: [22061] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status of an account.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        favorite: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        rated: z
          .object({
            value: z
              .int()
              .default(0)
              .meta({ examples: [9] })
              .exactOptional(),
          })
          .exactOptional(),
        watchlist: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdAlternativeTitles: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/alternative_titles',
      summary: 'Alternative Titles',
      description: 'Get the alternative titles for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        country: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        titles: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['RS'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Borilački klub'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['images'] })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['643197b96dea3a00d4377270'] })
                      .exactOptional(),
                    action: z
                      .string()
                      .meta({ examples: ['added'] })
                      .exactOptional(),
                    time: z
                      .string()
                      .meta({ examples: ['2023-04-08 16:35:05 UTC'] })
                      .exactOptional(),
                    iso_639_1: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    iso_3166_1: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    value: z
                      .object({
                        poster: z
                          .object({
                            file_path: z
                              .string()
                              .meta({ examples: ['/s9ZrHprviFCx3azfWNBtt1LPSnL.jpg'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdCredits: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [819] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Edward Norton'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Edward Norton'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [26.99] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg'] })
                .exactOptional(),
              cast_id: z
                .int()
                .default(0)
                .meta({ examples: [4] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['The Narrator'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['52fe4250c3a36847f80149f3'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [376] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Arnon Milchan'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Arnon Milchan'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [2.931] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/b2hBExX4NnczNAnLuTBF4kmNhZm.jpg'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['55731b8192514111610027d7'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Executive Producer'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/external_ids',
      summary: 'External IDs',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['tt0137523'] })
          .exactOptional(),
        wikidata_id: z.any().exactOptional(),
        facebook_id: z
          .string()
          .meta({ examples: ['FightClub'] })
          .exactOptional(),
        instagram_id: z.any().exactOptional(),
        twitter_id: z.any().exactOptional(),
      }),
    ),
  get3MovieMovieIdImages: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        backdrops: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [1.778] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [800] })
                .exactOptional(),
              iso_639_1: z.any().exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.622] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [20] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1422] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        logos: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [5.203] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [79] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['he'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.312] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [411] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        posters: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.667] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [900] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['pt'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.258] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [6] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [600] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdKeywords: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/keywords',
      summary: 'Keywords',
      successDescription: '200',
    })
    .input(z.object({ movie_id: z.string() }))
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        keywords: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [818] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['based on novel or book'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieLatest: oc
    .route({
      method: 'GET',
      path: '/3/movie/latest',
      summary: 'Latest',
      description: 'Get the newest movie ID.',
      successDescription: '200',
    })
    .output(
      z.object({
        adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        backdrop_path: z.any().exactOptional(),
        belongs_to_collection: z.any().exactOptional(),
        budget: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        genres: z.array(z.any()).exactOptional(),
        homepage: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1119232] })
          .exactOptional(),
        imdb_id: z.any().exactOptional(),
        original_language: z
          .string()
          .meta({ examples: ['fr'] })
          .exactOptional(),
        original_title: z
          .string()
          .meta({ examples: ['König Charles III'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        popularity: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        poster_path: z.any().exactOptional(),
        production_companies: z.array(z.any()).exactOptional(),
        production_countries: z.array(z.any()).exactOptional(),
        release_date: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        revenue: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        runtime: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        spoken_languages: z.array(z.any()).exactOptional(),
        status: z
          .string()
          .meta({ examples: ['Released'] })
          .exactOptional(),
        tagline: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['König Charles III'] })
          .exactOptional(),
        video: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        vote_average: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        vote_count: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdLists: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/lists',
      summary: 'Lists',
      description: 'Get the lists that a movie has been added to.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ examples: ['Movies I own'] })
                .exactOptional(),
              favorite_count: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [8248696] })
                .exactOptional(),
              item_count: z
                .int()
                .default(0)
                .meta({ examples: [409] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              list_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['My Movies'] })
                .exactOptional(),
              poster_path: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [122] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [2422] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/recommendations',
      summary: 'Recommendations',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  get3MovieMovieIdReleaseDates: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/release_dates',
      summary: 'Release Dates',
      description: 'Get the release dates and certifications for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['BG'] })
                .exactOptional(),
              release_dates: z
                .array(
                  z.object({
                    certification: z
                      .string()
                      .meta({ examples: ['c'] })
                      .exactOptional(),
                    descriptors: z.array(z.any()).exactOptional(),
                    iso_639_1: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    note: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    release_date: z
                      .string()
                      .meta({ examples: ['2012-08-28T00:00:00.000Z'] })
                      .exactOptional(),
                    type: z
                      .int()
                      .default(0)
                      .meta({ examples: [3] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdReviews: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/reviews',
      summary: 'Reviews',
      description: 'Get the user reviews for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              author: z
                .string()
                .meta({ examples: ['Goddard'] })
                .exactOptional(),
              author_details: z
                .object({
                  name: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({ examples: ['Goddard'] })
                    .exactOptional(),
                  avatar_path: z
                    .string()
                    .meta({
                      examples: [
                        '/https://secure.gravatar.com/avatar/f248ec34f953bc62cafcbdd81fddd6b6.jpg',
                      ],
                    })
                    .exactOptional(),
                  rating: z.any().exactOptional(),
                })
                .exactOptional(),
              content: z
                .string()
                .meta({
                  examples: [
                    'Pretty awesome movie.  It shows what one crazy person can convince other crazy people to do.  Everyone needs something to believe in.  I recommend Jesus Christ, but they want Tyler Durden.',
                  ],
                })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ examples: ['2018-06-09T17:51:53.359Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5b1c13b9c3a36848f2026384'] })
                .exactOptional(),
              updated_at: z
                .string()
                .meta({ examples: ['2021-06-23T15:58:09.421Z'] })
                .exactOptional(),
              url: z
                .string()
                .meta({ examples: ['https://www.themoviedb.org/review/5b1c13b9c3a36848f2026384'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [8] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdSimilar: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/similar',
      summary: 'Similar',
      description: 'Get the similar movies based on genres and keywords.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/3YAldML4EDyoC6RBpzceALigrAZ.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [9300] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Orlando'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'England, 1600. Queen Elizabeth I promises Orlando, a young nobleman obsessed with poetry, that she will grant him land and fortune if he agrees to satisfy a very particular request.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [7.768] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/xvz0qZkXXMq3dH2Revxii8drxWc.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1992-12-11'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Orlando'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [6.966] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [262] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [364] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [7269] })
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/translations',
      summary: 'Translations',
      description: 'Get the translations for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['SA'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['ar'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['العربية'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Arabic'] })
                .exactOptional(),
              data: z
                .object({
                  homepage: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'إدوارد يتعرض لضغوط حتى يصل به الحال إلى أنه لا يستطيع النوم لفتراتٍ طويلة، لكنه يجد بعض السلام في جلسات العلاج النفسي الجماعي، يتعرف إدوارد على أحد الأشخاص وهو (تايلر ديردن) الذي يحرره من تعلقه بالأشياء الذي تستعبده ،ثم يحرره من خوفه من الناس. يقومان معًا بإنشاء نادي القتال الذي يجذب الكثير من الأفراد المحبطين ،الذين يقومون بإخراج طاقة غضبهم وكرههم للعالم في القتال.',
                      ],
                    })
                    .exactOptional(),
                  runtime: z
                    .int()
                    .default(0)
                    .meta({ examples: [0] })
                    .exactOptional(),
                  tagline: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdVideos: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/videos',
      summary: 'Videos',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  examples: [
                    'Fight Club (1999) Trailer - Starring Brad Pitt, Edward Norton, Helena Bonham Carter',
                  ],
                })
                .exactOptional(),
              key: z
                .string()
                .meta({ examples: ['O-b2VfmmbyA'] })
                .exactOptional(),
              site: z
                .string()
                .meta({ examples: ['YouTube'] })
                .exactOptional(),
              size: z
                .int()
                .default(0)
                .meta({ examples: [720] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Trailer'] })
                .exactOptional(),
              official: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              published_at: z
                .string()
                .meta({ examples: ['2016-03-05T02:03:14.000Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['639d5326be6d88007f170f44'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3MovieMovieIdWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/movie/{movie_id}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a movie.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        results: z
          .object({
            AE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AE'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AL'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AR'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AT'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=AU'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BA'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BB'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BE'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BG'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BH'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BO'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BR'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=BS'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CA'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/sB5vHrmYmliwUvBwZe8HpXo9r8m.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [305] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Crave Starz'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CH'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [150] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['blue TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [150] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['blue TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CL'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CO'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CR'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CV: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CV'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=CZ'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/wTF37o4jOkQfjnWe41gmeuASYZA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [308] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['O2 TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DE'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DK'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=DO'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EC'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EE'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=EG'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ES: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ES'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ads: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FI'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FJ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FJ'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=FR'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GB'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GF: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GF'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GI'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GR'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=GT'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HK'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HN'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HR'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ads: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xrHrIraInfRXnrz1zHhY1tXJowg.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [572] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['RTL Play'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=HU'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ID: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ID'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [122] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Hotstar'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IE'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IL'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IN'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IQ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IQ'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IS'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=IT'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JM'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JO'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JP: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=JP'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/g8jqHtXJsMlc8B1Gb0Rt8AvUJMn.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [85] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['dTV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            KR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=KR'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [356] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['wavve'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            KW: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=KW'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LB'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LI'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LT'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [553] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Telia Play'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [15] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LV: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=LV'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MD: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MD'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [26] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MK'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MT'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MU'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [15] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [15] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MX: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MX'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MY'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [122] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Hotstar'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=MZ'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [16] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [16] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NL'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [71] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Pathé Thuis'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [71] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Pathé Thuis'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NO'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=NZ'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            OM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=OM'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PA'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PE'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PH'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PK'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/t2yyOv40HZeVlLjYsCsPHnWLk4W.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Netflix'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PL'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PS'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PT'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/dUeHhim2WUZz8S7EWjv0Ws6anRP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [242] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Meo'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=PY'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            QA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=QA'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RO'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RS'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=RU'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [113] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Ivi'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [113] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Ivi'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/zLM7f1w2L8TU2Fspzns72m6h3yY.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [501] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Wink'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1000] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SA'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SE'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SG'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SI'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [35] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Rakuten TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SK'],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SM'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [337] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Disney Plus'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SV: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=SV'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TH'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [122] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Hotstar'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TR'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TT'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TW: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=TW'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            UG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=UG'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [16] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [16] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            US: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=US'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jPXksae158ukMLFhhlNvzsvaEyt.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [257] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['fuboTV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            UY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=UY'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            VE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=VE'],
                  })
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            YE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=YE'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: ['https://www.themoviedb.org/movie/550-fight-club/watch?locale=ZA'],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [119] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Prime Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [1] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  post3MovieMovieIdRating: oc
    .route({
      method: 'POST',
      path: '/3/movie/{movie_id}/rating',
      summary: 'Add Rating',
      description: 'Rate a movie and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  delete3MovieMovieIdRating: oc
    .route({
      method: 'DELETE',
      path: '/3/movie/{movie_id}/rating',
      summary: 'Delete Rating',
      description: 'Delete a user rating.',
      successDescription: '200',
    })
    .input(
      z.object({
        movie_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [13] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was deleted successfully.'] })
          .exactOptional(),
      }),
    ),
  get3NetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}',
      summary: 'Details',
      successDescription: '200',
    })
    .input(
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        headquarters: z
          .string()
          .meta({ examples: ['New York City, New York'] })
          .exactOptional(),
        homepage: z
          .string()
          .meta({ examples: ['https://www.hbo.com'] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [49] })
          .exactOptional(),
        logo_path: z
          .string()
          .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['HBO'] })
          .exactOptional(),
        origin_country: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
      }),
    ),
  get3NetworkNetworkIdAlternativeNames: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}/alternative_names',
      summary: 'Alternative Names',
      description: 'Get the alternative names of a network.',
      successDescription: '200',
    })
    .input(
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [49] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['Home Box Office'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3NetworkNetworkIdImages: oc
    .route({
      method: 'GET',
      path: '/3/network/{network_id}/images',
      summary: 'Images',
      description: 'Get the TV network logos by id.',
      successDescription: '200',
    })
    .input(
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [49] })
          .exactOptional(),
        logos: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [2.425287356321839] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [174] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5a7a67a40e0a26020a000091'] })
                .exactOptional(),
              file_type: z
                .string()
                .meta({ examples: ['.svg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.318] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [3] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [422] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3PersonPopular: oc
    .route({
      method: 'GET',
      path: '/3/person/popular',
      summary: 'Popular',
      description: 'Get a list of people ordered by popularity.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [224513] })
                .exactOptional(),
              known_for: z
                .array(
                  z.object({
                    adult: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    backdrop_path: z
                      .string()
                      .meta({ examples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'] })
                      .exactOptional(),
                    genre_ids: z
                      .array(
                        z
                          .int()
                          .default(0)
                          .meta({ examples: [878] }),
                      )
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [335984] })
                      .exactOptional(),
                    media_type: z
                      .string()
                      .meta({ examples: ['movie'] })
                      .exactOptional(),
                    original_language: z
                      .string()
                      .meta({ examples: ['en'] })
                      .exactOptional(),
                    original_title: z
                      .string()
                      .meta({ examples: ['Blade Runner 2049'] })
                      .exactOptional(),
                    overview: z
                      .string()
                      .meta({
                        examples: [
                          "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                        ],
                      })
                      .exactOptional(),
                    poster_path: z
                      .string()
                      .meta({ examples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'] })
                      .exactOptional(),
                    release_date: z
                      .string()
                      .meta({ examples: ['2017-10-04'] })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ examples: ['Blade Runner 2049'] })
                      .exactOptional(),
                    video: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    vote_average: z
                      .number()
                      .default(0)
                      .meta({ examples: [7.5] })
                      .exactOptional(),
                    vote_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [11771] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Ana de Armas'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [343.33] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [500] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [10000] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonId: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}',
      summary: 'Details',
      description: 'Query the top level details of a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        also_known_as: z
          .array(z.string().meta({ examples: ['Thomas Jeffrey Hanks'] }))
          .exactOptional(),
        biography: z
          .string()
          .meta({
            examples: [
              "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
            ],
          })
          .exactOptional(),
        birthday: z
          .string()
          .meta({ examples: ['1956-07-09'] })
          .exactOptional(),
        deathday: z.any().exactOptional(),
        gender: z
          .int()
          .default(0)
          .meta({ examples: [2] })
          .exactOptional(),
        homepage: z.any().exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['nm0000158'] })
          .exactOptional(),
        known_for_department: z
          .string()
          .meta({ examples: ['Acting'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Tom Hanks'] })
          .exactOptional(),
        place_of_birth: z
          .string()
          .meta({ examples: ['Concord, California, USA'] })
          .exactOptional(),
        popularity: z
          .number()
          .default(0)
          .meta({ examples: [82.989] })
          .exactOptional(),
        profile_path: z
          .string()
          .meta({ examples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        end_date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['biography'] })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['640469b113654500ba4e859a'] })
                      .exactOptional(),
                    action: z
                      .string()
                      .meta({ examples: ['added'] })
                      .exactOptional(),
                    time: z
                      .string()
                      .meta({ examples: ['2023-03-05 10:06:41 UTC'] })
                      .exactOptional(),
                    iso_639_1: z
                      .string()
                      .meta({ examples: ['ca'] })
                      .exactOptional(),
                    iso_3166_1: z
                      .string()
                      .meta({ examples: ['ES'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({
                        examples: [
                          'Thomas "Tom" Jeffrey Hanks (Concord, Califòrnia, 9 de juliol de 1956) és un actor de cinema i productor estatunidenc, guanyador dues vegades de l\'Oscar al millor actor i considerat un dels més versàtils i talentosos del cinema actual.\n\nHanks és l\'actor que més diners ha guanyat de tota la història del cinema amb un total de gairebé sis mil milions de dòlars (setembre 2006). És també copropietari de Playtone, una companyia de producció de pel·lícules.',
                        ],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdCombinedCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/combined_credits',
      summary: 'Combined Credits',
      description: 'Get the combined movie and TV credits that belong to a person.',
      successDescription: '200',
    })
    .input(
      z.object({ person_id: z.string(), language: z.string().default('en-US').exactOptional() }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [35] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [62.225] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1994-06-23'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.481] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [24535] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['52fe420ec3a36847f800074f'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [99] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [87061] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['fr'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Le Voyage extraordinaire'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [6.007] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2011-12-08'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Extraordinary Voyage'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.6] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [47] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5d818a63d34eb3002c4f8fea'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Crew'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Thanks'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/external_ids',
      summary: 'External IDs',
      description: "Get the external ID's that belong to a person.",
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
        freebase_mid: z
          .string()
          .meta({ examples: ['/m/0bxtg'] })
          .exactOptional(),
        freebase_id: z
          .string()
          .meta({ examples: ['/en/tom_hanks'] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['nm0000158'] })
          .exactOptional(),
        tvrage_id: z
          .int()
          .default(0)
          .meta({ examples: [14293] })
          .exactOptional(),
        wikidata_id: z
          .string()
          .meta({ examples: ['Q2263'] })
          .exactOptional(),
        facebook_id: z
          .string()
          .meta({ examples: ['TomHanks'] })
          .exactOptional(),
        instagram_id: z
          .string()
          .meta({ examples: ['tomhanks'] })
          .exactOptional(),
        tiktok_id: z
          .string()
          .meta({ examples: ['tomhanks'] })
          .exactOptional(),
        twitter_id: z
          .string()
          .meta({ examples: ['tomhanks'] })
          .exactOptional(),
        youtube_id: z.any().exactOptional(),
      }),
    ),
  get3PersonPersonIdImages: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/images',
      summary: 'Images',
      description: 'Get the profile images that belong to a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [287] })
          .exactOptional(),
        profiles: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.666] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [980] })
                .exactOptional(),
              iso_639_1: z.any().exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/cckcYc2v0yh1tc9QjRelptcOBko.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.288] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [89] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [653] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3PersonLatest: oc
    .route({
      method: 'GET',
      path: '/3/person/latest',
      summary: 'Latest',
      description:
        'Get the newest created person. This is a live response and will continuously change.',
      successDescription: '200',
    })
    .output(
      z.object({
        adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        also_known_as: z.array(z.any()).exactOptional(),
        biography: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        birthday: z.any().exactOptional(),
        deathday: z.any().exactOptional(),
        gender: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        homepage: z.any().exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [4064343] })
          .exactOptional(),
        imdb_id: z.any().exactOptional(),
        known_for_department: z.any().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Ángel Cruz'] })
          .exactOptional(),
        place_of_birth: z.any().exactOptional(),
        popularity: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        profile_path: z.any().exactOptional(),
      }),
    ),
  get3PersonPersonIdMovieCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/movie_credits',
      summary: 'Movie Credits',
      description: 'Get the movie credits for a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [35] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [62.225] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1994-06-23'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.481] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [24535] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['Forrest Gump'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['52fe420ec3a36847f800074f'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [99] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [87061] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['fr'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Le Voyage extraordinaire'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [6.007] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2011-12-08'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['The Extraordinary Voyage'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.6] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [47] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5d818a63d34eb3002c4f8fea'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Crew'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Thanks'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdTvCredits: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/tv_credits',
      summary: 'TV Credits',
      description: 'Get the TV credits that belong to a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/ttvojTMgaIN7U8gqB5LlNqO4vPN.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [10767] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1900] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['LIVE with Kelly and Mark'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'A morning talk show with A-list celebrity guests, top-notch performances and one-of-a-kind segments that are unrivaled on daytime television, plus spontaneous, hilarious and unpredictable talk.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [700.508] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/l5y8egG27p2fSTyq8s21SQMmQLy.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['1988-09-05'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['LIVE with Kelly and Mark'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.4] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [25] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['52571af019c29571140d5c92'] })
                .exactOptional(),
              episode_count: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/6uMA6EAiwcsCqQJwWgYwtORvE0v.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [35] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [2391] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Tales from the Crypt'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Cadaverous scream legend the Crypt Keeper is your macabre host for these forays of fright and fun based on the classic E.C. Comics tales from back in the day. So shamble up to the bar and pick your poison. Will it be an insane Santa on a personal slay ride? Honeymooners out to fulfill the "til death do we part" vow ASAP?',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [24.88] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/dDfXQH6Kg2JNASI0dqNALukjhk1.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['1989-06-10'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Tales from the Crypt'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.978] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [757] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['525734f3760ee3776a397211'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Directing'] })
                .exactOptional(),
              episode_count: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Director'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdTaggedImages: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/tagged_images',
      summary: 'Tagged Images',
      description: 'Get the tagged images for a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.6666666666666666] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/1wY4psJ5NVEhCuOYROwLH2XExM2.jpg'] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [1500] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5b235d740e0a265b5d0031d9'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.456] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [7] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1000] })
                .exactOptional(),
              image_type: z
                .string()
                .meta({ examples: ['poster'] })
                .exactOptional(),
              media: z
                .object({
                  adult: z
                    .boolean()
                    .default(true)
                    .meta({ examples: [false] })
                    .exactOptional(),
                  backdrop_path: z
                    .string()
                    .meta({ examples: ['/bdD39MpSVhKjxarTxLSfX6baoMP.jpg'] })
                    .exactOptional(),
                  id: z
                    .int()
                    .default(0)
                    .meta({ examples: [857] })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['Saving Private Ryan'] })
                    .exactOptional(),
                  original_language: z
                    .string()
                    .meta({ examples: ['en'] })
                    .exactOptional(),
                  original_title: z
                    .string()
                    .meta({ examples: ['Saving Private Ryan'] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'As U.S. troops storm the beaches of Normandy, three brothers lie dead on the battlefield, with a fourth trapped behind enemy lines. Ranger captain John Miller and seven men are tasked with penetrating German-held territory and bringing the boy home.',
                      ],
                    })
                    .exactOptional(),
                  poster_path: z
                    .string()
                    .meta({ examples: ['/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg'] })
                    .exactOptional(),
                  media_type: z
                    .string()
                    .meta({ examples: ['movie'] })
                    .exactOptional(),
                  genre_ids: z
                    .array(
                      z
                        .int()
                        .default(0)
                        .meta({ examples: [18] }),
                    )
                    .exactOptional(),
                  popularity: z
                    .number()
                    .default(0)
                    .meta({ examples: [70.45] })
                    .exactOptional(),
                  release_date: z
                    .string()
                    .meta({ examples: ['1998-07-24'] })
                    .exactOptional(),
                  video: z
                    .boolean()
                    .default(true)
                    .meta({ examples: [false] })
                    .exactOptional(),
                  vote_average: z
                    .number()
                    .default(0)
                    .meta({ examples: [8.208] })
                    .exactOptional(),
                  vote_count: z
                    .int()
                    .default(0)
                    .meta({ examples: [14134] })
                    .exactOptional(),
                })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [13] })
          .exactOptional(),
      }),
    ),
  get3PersonPersonIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/person/{person_id}/translations',
      summary: 'Translations',
      description: 'Get the translations that belong to a person.',
      successDescription: '200',
    })
    .input(
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [31] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
              data: z
                .object({
                  biography: z
                    .string()
                    .meta({
                      examples: [
                        "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
                      ],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Tom Hanks'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3ReviewReviewId: oc
    .route({
      method: 'GET',
      path: '/3/review/{review_id}',
      summary: 'Details',
      description: 'Retrieve the details of a movie or TV show review.',
      successDescription: '200',
    })
    .input(z.object({ review_id: z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['640b2aeecaaca20079decdcc'] })
          .exactOptional(),
        author: z
          .string()
          .meta({ examples: ['Ricardo Oliveira'] })
          .exactOptional(),
        author_details: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Ricardo Oliveira'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['RSOliveira'] })
              .exactOptional(),
            avatar_path: z
              .string()
              .meta({ examples: ['/23Cl7rhsknc7IIAcZZAGKzovjTu.jpg'] })
              .exactOptional(),
            rating: z
              .int()
              .default(0)
              .meta({ examples: [9] })
              .exactOptional(),
          })
          .exactOptional(),
        content: z
          .string()
          .meta({
            examples: [
              '"The Last of Us" is a post-apocalyptic TV series based on the popular video game of the same name. The story follows the journey of Joel, a smuggler, and Ellie, a teenage girl who may be the key to finding a cure for a deadly fungal infection that has ravaged the world.\r\n\r\nThe series features outstanding performances from Pedro Pascal as Joel, Bella Ramsey as Ellie, and Anna Torv as Tess. The chemistry between the main characters is excellent, and the casting is spot-on.\r\n\r\nThe show\'s writing is superb, and it captures the essence of the video game while adding a fresh perspective. The narrative is engaging, and the pacing is just right, with each episode leaving you on the edge of your seat, eager to see what happens next.\r\n\r\nThe show\'s production value is top-notch, with stunning visuals and cinematography that capture the bleak and haunting atmosphere of a post-apocalyptic world. The use of practical effects and makeup is impressive and adds to the overall immersion of the story.\r\n\r\nOverall, "The Last of Us" is an outstanding TV series that does justice to the source material. It\'s a must-watch for fans of the video game and anyone who enjoys gripping and emotional storytelling. I would rate it a 9 out of 10.\r\n\r\n \r\n\r\nWritten and Reviewed by RSOliveira',
            ],
          })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2023-03-10T13:04:46.674Z'] })
          .exactOptional(),
        iso_639_1: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        media_id: z
          .int()
          .default(0)
          .meta({ examples: [100088] })
          .exactOptional(),
        media_title: z
          .string()
          .meta({ examples: ['The Last of Us'] })
          .exactOptional(),
        media_type: z
          .string()
          .meta({ examples: ['tv'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2023-03-10T13:04:46.734Z'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://www.themoviedb.org/review/640b2aeecaaca20079decdcc'] })
          .exactOptional(),
      }),
    ),
  get3SearchCollection: oc
    .route({
      method: 'GET',
      path: '/3/search/collection',
      summary: 'Collection',
      description: 'Search for collections by their original, translated and alternative names.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/zuW6fOiusv4X9nnW3paHGfXcSll.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [86311] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['The Avengers Collection'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['The Avengers Collection'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'A superhero film series produced by Marvel Studios based on the Marvel Comics superhero team of the same name, and part of the Marvel Cinematic Universe (MCU).  The series features an ensemble cast from the Marvel Cinematic Universe series films, as they join forces for the peacekeeping organization S.H.I.E.L.D. led by Nick Fury.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/yFSIUVTCvgYrpalUktulvk3Gi5Y.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3SearchCompany: oc
    .route({
      method: 'GET',
      path: '/3/search/company',
      summary: 'Company',
      description: 'Search for companies by their original and alternative names.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [3268] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['HBO'] })
                .exactOptional(),
              origin_country: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [2] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [22] })
          .exactOptional(),
      }),
    ),
  get3SearchKeyword: oc
    .route({
      method: 'GET',
      path: '/3/search/keyword',
      summary: 'Keyword',
      description: 'Search for keywords by their name.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [262419] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['lost'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [5] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [84] })
          .exactOptional(),
      }),
    ),
  get3SearchMovie: oc
    .route({
      method: 'GET',
      path: '/3/search/movie',
      summary: 'Movie',
      description: 'Search for movies by their original, translated and alternative titles.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        primary_release_year: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        region: z.string().exactOptional(),
        year: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [550] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Fight Club'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground "fight clubs" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [73.433] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1999-10-15'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Fight Club'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.433] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [26279] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [2] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [39] })
          .exactOptional(),
      }),
    ),
  get3SearchMulti: oc
    .route({
      method: 'GET',
      path: '/3/search/multi',
      summary: 'Multi',
      description:
        'Use multi search when you want to search for movies, TV shows and people in a single request.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/aDYSnJAK0BTVeE8osOy22Kz3SXY.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [11] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Star Wars'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Star Wars'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [12] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [78.047] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['1977-05-25'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.208] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [18528] })
                .exactOptional(),
              name: z.string().exactOptional(),
              original_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [11] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [201] })
          .exactOptional(),
      }),
    ),
  get3SearchPerson: oc
    .route({
      method: 'GET',
      path: '/3/search/person',
      summary: 'Person',
      description: 'Search for people by their name and also known as names.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [31] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Tom Hanks'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Tom Hanks'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [84.631] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'] })
                .exactOptional(),
              known_for: z
                .array(
                  z.object({
                    adult: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    backdrop_path: z
                      .string()
                      .meta({ examples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'] })
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [13] })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ examples: ['Forrest Gump'] })
                      .exactOptional(),
                    original_language: z
                      .string()
                      .meta({ examples: ['en'] })
                      .exactOptional(),
                    original_title: z
                      .string()
                      .meta({ examples: ['Forrest Gump'] })
                      .exactOptional(),
                    overview: z
                      .string()
                      .meta({
                        examples: [
                          'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                        ],
                      })
                      .exactOptional(),
                    poster_path: z
                      .string()
                      .meta({ examples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'] })
                      .exactOptional(),
                    media_type: z
                      .string()
                      .meta({ examples: ['movie'] })
                      .exactOptional(),
                    genre_ids: z
                      .array(
                        z
                          .int()
                          .default(0)
                          .meta({ examples: [35] }),
                      )
                      .exactOptional(),
                    popularity: z
                      .number()
                      .default(0)
                      .meta({ examples: [67.209] })
                      .exactOptional(),
                    release_date: z
                      .string()
                      .meta({ examples: ['1994-06-23'] })
                      .exactOptional(),
                    video: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    vote_average: z
                      .number()
                      .default(0)
                      .meta({ examples: [8.481] })
                      .exactOptional(),
                    vote_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [24525] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3SearchTv: oc
    .route({
      method: 'GET',
      path: '/3/search/tv',
      summary: 'TV',
      description: 'Search for TV shows by their original, translated and also known as names.',
      successDescription: '200',
    })
    .input(
      z.object({
        query: z.string(),
        first_air_date_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_adult: z.stringbool().default(false).exactOptional(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1396] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [298.884] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2008-01-20'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.879] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [11536] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
  get3TrendingAllTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/all/{time_window}',
      summary: 'All',
      description: 'Get the trending movies, TV shows and people.',
      successDescription: '200',
    })
    .input(
      z.object({
        time_window: z.enum(['day', 'week']).default('day'),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [934433] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [27] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [609.941] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-03-08'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.374] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [684] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1000] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [20000] })
          .exactOptional(),
      }),
    ),
  get3TrendingMovieTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/movie/{time_window}',
      summary: 'Movies',
      description: 'Get the trending movies on TMDB.',
      successDescription: '200',
    })
    .input(
      z.object({
        time_window: z.enum(['day', 'week']).default('day'),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [934433] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_title: z
                .string()
                .meta({ examples: ['Scream VI'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['movie'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [27] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [609.941] })
                .exactOptional(),
              release_date: z
                .string()
                .meta({ examples: ['2023-03-08'] })
                .exactOptional(),
              video: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.374] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [684] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1000] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [20000] })
          .exactOptional(),
      }),
    ),
  get3TrendingPersonTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/person/{time_window}',
      summary: 'People',
      description: 'Get the trending people on TMDB.',
      successDescription: '200',
    })
    .input(
      z.object({
        time_window: z.enum(['day', 'week']).default('day'),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [224513] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Ana de Armas'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Ana de Armas'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['person'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [349.766] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'] })
                .exactOptional(),
              known_for: z
                .array(
                  z.object({
                    adult: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    backdrop_path: z
                      .string()
                      .meta({ examples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'] })
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [335984] })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ examples: ['Blade Runner 2049'] })
                      .exactOptional(),
                    original_language: z
                      .string()
                      .meta({ examples: ['en'] })
                      .exactOptional(),
                    original_title: z
                      .string()
                      .meta({ examples: ['Blade Runner 2049'] })
                      .exactOptional(),
                    overview: z
                      .string()
                      .meta({
                        examples: [
                          "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                        ],
                      })
                      .exactOptional(),
                    poster_path: z
                      .string()
                      .meta({ examples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'] })
                      .exactOptional(),
                    media_type: z
                      .string()
                      .meta({ examples: ['movie'] })
                      .exactOptional(),
                    genre_ids: z
                      .array(
                        z
                          .int()
                          .default(0)
                          .meta({ examples: [878] }),
                      )
                      .exactOptional(),
                    popularity: z
                      .number()
                      .default(0)
                      .meta({ examples: [79.571] })
                      .exactOptional(),
                    release_date: z
                      .string()
                      .meta({ examples: ['2017-10-04'] })
                      .exactOptional(),
                    video: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    vote_average: z
                      .number()
                      .default(0)
                      .meta({ examples: [7.531] })
                      .exactOptional(),
                    vote_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [11771] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1000] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [20000] })
          .exactOptional(),
      }),
    ),
  get3TrendingTvTimeWindow: oc
    .route({
      method: 'GET',
      path: '/3/trending/tv/{time_window}',
      summary: 'TV',
      description: 'Get the trending TV shows on TMDB.',
      successDescription: '200',
    })
    .input(
      z.object({
        time_window: z.enum(['day', 'week']).default('day'),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/8P15FsYcTwQZ4G5rRMd1TKD14Aq.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [103768] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Sweet Tooth'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Sweet Tooth'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "On a perilous adventure across a post-apocalyptic world, a lovable boy who's half-human and half-deer searches for a new beginning with a gruff protector.",
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/dBxxtfhC4vYrxB2fLsSxOTY2dQc.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['tv'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [137.498] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2021-06-04'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [7.928] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1094] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1000] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [20000] })
          .exactOptional(),
      }),
    ),
  get3TvAiringToday: oc
    .route({
      method: 'GET',
      path: '/3/tv/airing_today',
      summary: 'Airing Today',
      description: 'Get a list of TV shows airing today.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              backdrop_path: z
                .string()
                .meta({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2023-01-23'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [9648] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [202250] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['PH'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['tl'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [2797.914] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [14] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [265] })
          .exactOptional(),
      }),
    ),
  get3TvOnTheAir: oc
    .route({
      method: 'GET',
      path: '/3/tv/on_the_air',
      summary: 'On The Air',
      description: 'Get a list of TV shows that air in the next 7 days.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              backdrop_path: z
                .string()
                .meta({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2023-01-23'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [9648] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [202250] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['PH'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['tl'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [2797.914] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [58] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1151] })
          .exactOptional(),
      }),
    ),
  get3TvPopular: oc
    .route({
      method: 'GET',
      path: '/3/tv/popular',
      summary: 'Popular',
      description: 'Get a list of TV shows ordered by popularity.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              backdrop_path: z
                .string()
                .meta({ examples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2023-01-23'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [9648] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [202250] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['PH'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['tl'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Dirty Linen'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [2797.914] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [13] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [7416] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [148302] })
          .exactOptional(),
      }),
    ),
  get3TvTopRated: oc
    .route({
      method: 'GET',
      path: '/3/tv/top_rated',
      summary: 'Top Rated',
      description: 'Get a list of TV shows ordered by rating.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              backdrop_path: z
                .string()
                .meta({ examples: ['/99vBORZixICa32Pwdwj0lWcr8K.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2021-09-03'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [10764] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [130392] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ["The D'Amelio Show"] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ["The D'Amelio Show"] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    'From relative obscurity and a seemingly normal life, to overnight success and thrust into the Hollywood limelight overnight, the D’Amelios are faced with new challenges and opportunities they could not have imagined.',
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [12.459] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/phv2Jc4H8cvRzvTKb9X1uKMboTu.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.9] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [3190] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [142] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [2833] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesId: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}',
      summary: 'Details',
      description: 'Get the details of a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        backdrop_path: z
          .string()
          .meta({ examples: ['/6LWy0jvMpmjoS9fojNgHIKoWL05.jpg'] })
          .exactOptional(),
        created_by: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [9813] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8c219c2956ff604858a'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['David Benioff'] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/xvNN5huL0X8yJ7h3IZfGG4O2zBD.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        episode_run_time: z
          .array(
            z
              .int()
              .default(0)
              .meta({ examples: [60] }),
          )
          .exactOptional(),
        first_air_date: z
          .string()
          .meta({ examples: ['2011-04-17'] })
          .exactOptional(),
        genres: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [10765] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Sci-Fi & Fantasy'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        homepage: z
          .string()
          .meta({ examples: ['http://www.hbo.com/game-of-thrones'] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        in_production: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        languages: z.array(z.string().meta({ examples: ['en'] })).exactOptional(),
        last_air_date: z
          .string()
          .meta({ examples: ['2019-05-19'] })
          .exactOptional(),
        last_episode_to_air: z
          .object({
            id: z
              .int()
              .default(0)
              .meta({ examples: [1551830] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['The Iron Throne'] })
              .exactOptional(),
            overview: z
              .string()
              .meta({
                examples: [
                  "In the aftermath of the devastating attack on King's Landing, Daenerys must face the survivors.",
                ],
              })
              .exactOptional(),
            vote_average: z
              .number()
              .default(0)
              .meta({ examples: [4.809] })
              .exactOptional(),
            vote_count: z
              .int()
              .default(0)
              .meta({ examples: [241] })
              .exactOptional(),
            air_date: z
              .string()
              .meta({ examples: ['2019-05-19'] })
              .exactOptional(),
            episode_number: z
              .int()
              .default(0)
              .meta({ examples: [6] })
              .exactOptional(),
            production_code: z
              .string()
              .meta({ examples: ['806'] })
              .exactOptional(),
            runtime: z
              .int()
              .default(0)
              .meta({ examples: [80] })
              .exactOptional(),
            season_number: z
              .int()
              .default(0)
              .meta({ examples: [8] })
              .exactOptional(),
            show_id: z
              .int()
              .default(0)
              .meta({ examples: [1399] })
              .exactOptional(),
            still_path: z
              .string()
              .meta({ examples: ['/zBi2O5EJfgTS6Ae0HdAYLm9o2nf.jpg'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Game of Thrones'] })
          .exactOptional(),
        next_episode_to_air: z.any().exactOptional(),
        networks: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [49] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['HBO'] })
                .exactOptional(),
              origin_country: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        number_of_episodes: z
          .int()
          .default(0)
          .meta({ examples: [73] })
          .exactOptional(),
        number_of_seasons: z
          .int()
          .default(0)
          .meta({ examples: [8] })
          .exactOptional(),
        origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
        original_language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        original_name: z
          .string()
          .meta({ examples: ['Game of Thrones'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({
            examples: [
              "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
            ],
          })
          .exactOptional(),
        popularity: z
          .number()
          .default(0)
          .meta({ examples: [346.098] })
          .exactOptional(),
        poster_path: z
          .string()
          .meta({ examples: ['/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg'] })
          .exactOptional(),
        production_companies: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [76043] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/9RO2vbQ67otPrBLXCaC8UMp3Qat.png'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Revolution Sun Studios'] })
                .exactOptional(),
              origin_country: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        production_countries: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['GB'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['United Kingdom'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        seasons: z
          .array(
            z.object({
              air_date: z
                .string()
                .meta({ examples: ['2010-12-05'] })
                .exactOptional(),
              episode_count: z
                .int()
                .default(0)
                .meta({ examples: [272] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [3627] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Specials'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/kMTcwNRfFKCZ0O2OaBZS0nZ2AIe.jpg'] })
                .exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        spoken_languages: z
          .array(
            z.object({
              english_name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['English'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['Ended'] })
          .exactOptional(),
        tagline: z
          .string()
          .meta({ examples: ['Winter Is Coming'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['Scripted'] })
          .exactOptional(),
        vote_average: z
          .number()
          .default(0)
          .meta({ examples: [8.438] })
          .exactOptional(),
        vote_count: z
          .int()
          .default(0)
          .meta({ examples: [21390] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        favorite: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        rated: z
          .object({
            value: z
              .int()
              .default(0)
              .meta({ examples: [9] })
              .exactOptional(),
          })
          .exactOptional(),
        watchlist: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdAggregateCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/aggregate_credits',
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1223786] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Emilia Clarke'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Emilia Clarke'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [42.737] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/u59kTmNHXzaGZqokivxLPiBVIML.jpg'] })
                .exactOptional(),
              roles: z
                .array(
                  z.object({
                    credit_id: z
                      .string()
                      .meta({ examples: ['5256c8af19c2956ff60479f6'] })
                      .exactOptional(),
                    character: z
                      .string()
                      .meta({ examples: ['Daenerys Targaryen'] })
                      .exactOptional(),
                    episode_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [78] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              total_episode_count: z
                .int()
                .default(0)
                .meta({ examples: [78] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [6] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [6411] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Art'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Deborah Riley'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Deborah Riley'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [1.4] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/cjhADpqdrnwB1PdDUKaBnWrIj2Q.jpg'] })
                .exactOptional(),
              jobs: z
                .array(
                  z.object({
                    credit_id: z
                      .string()
                      .meta({ examples: ['54eee9e5c3a3686d5800584e'] })
                      .exactOptional(),
                    job: z
                      .string()
                      .meta({ examples: ['Production Design'] })
                      .exactOptional(),
                    episode_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [43] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Art'] })
                .exactOptional(),
              total_episode_count: z
                .int()
                .default(0)
                .meta({ examples: [43] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdAlternativeTitles: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/alternative_titles',
      summary: 'Alternative Titles',
      description: 'Get the alternative titles that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['AL'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Froni i shpatave'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        end_date: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['images'] })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['640435cf021cee0084710972'] })
                      .exactOptional(),
                    action: z
                      .string()
                      .meta({ examples: ['updated'] })
                      .exactOptional(),
                    time: z
                      .string()
                      .meta({ examples: ['2023-03-05 06:25:19 UTC'] })
                      .exactOptional(),
                    iso_639_1: z
                      .string()
                      .meta({ examples: ['en'] })
                      .exactOptional(),
                    iso_3166_1: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    value: z
                      .object({
                        poster: z
                          .object({
                            file_path: z
                              .string()
                              .meta({ examples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'] })
                              .exactOptional(),
                            iso_639_1: z
                              .string()
                              .meta({ examples: ['en'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    original_value: z
                      .object({
                        poster: z
                          .object({
                            file_path: z
                              .string()
                              .meta({ examples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'] })
                              .exactOptional(),
                            iso_639_1: z
                              .string()
                              .meta({ examples: ['fr'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdContentRatings: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/content_ratings',
      summary: 'Content Ratings',
      description: 'Get the content ratings that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              descriptors: z.array(z.any()).exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['DE'] })
                .exactOptional(),
              rating: z
                .string()
                .meta({ examples: ['16'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/credits',
      summary: 'Credits',
      description: 'Get the latest season credits of a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [22970] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [30.6] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['Tyrion Lannister'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8b219c2956ff6047cd8'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1406855] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Duncan Muggoch'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Duncan Muggoch'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [1.592] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/ukGjJ62Ejd4cFziald03G34Fsrp.jpg'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5ceab029c3a3682e93217a85'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Producer'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdEpisodeGroups: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/episode_groups',
      summary: 'Episode Groups',
      description: 'Get the episode groups that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              episode_count: z
                .int()
                .default(0)
                .meta({ examples: [102] })
                .exactOptional(),
              group_count: z
                .int()
                .default(0)
                .meta({ examples: [9] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5e9077d2e640d600151f32bd'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Aired Order'] })
                .exactOptional(),
              network: z
                .object({
                  id: z
                    .int()
                    .default(0)
                    .meta({ examples: [49] })
                    .exactOptional(),
                  logo_path: z
                    .string()
                    .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['HBO'] })
                    .exactOptional(),
                  origin_country: z
                    .string()
                    .meta({ examples: ['US'] })
                    .exactOptional(),
                })
                .exactOptional(),
              type: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['tt0944947'] })
          .exactOptional(),
        freebase_mid: z
          .string()
          .meta({ examples: ['/m/0524b41'] })
          .exactOptional(),
        freebase_id: z
          .string()
          .meta({ examples: ['/en/game_of_thrones'] })
          .exactOptional(),
        tvdb_id: z
          .int()
          .default(0)
          .meta({ examples: [121361] })
          .exactOptional(),
        tvrage_id: z
          .int()
          .default(0)
          .meta({ examples: [24493] })
          .exactOptional(),
        wikidata_id: z
          .string()
          .meta({ examples: ['Q23572'] })
          .exactOptional(),
        facebook_id: z
          .string()
          .meta({ examples: ['GameOfThrones'] })
          .exactOptional(),
        instagram_id: z
          .string()
          .meta({ examples: ['gameofthrones'] })
          .exactOptional(),
        twitter_id: z
          .string()
          .meta({ examples: ['GameOfThrones'] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV series.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        backdrops: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [1.778] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [800] })
                .exactOptional(),
              iso_639_1: z.any().exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.622] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [20] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1422] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        logos: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [5.203] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [79] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['he'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.312] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [411] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        posters: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.667] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [900] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['pt'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.258] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [6] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [600] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdKeywords: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/keywords',
      summary: 'Keywords',
      description: 'Get a list of keywords that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['based on novel or book'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [818] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvLatest: oc
    .route({
      method: 'GET',
      path: '/3/tv/latest',
      summary: 'Latest',
      description: 'Get the newest TV show ID.',
      successDescription: '200',
    })
    .output(
      z.object({
        adult: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        backdrop_path: z.any().exactOptional(),
        created_by: z.array(z.any()).exactOptional(),
        episode_run_time: z.array(z.any()).exactOptional(),
        first_air_date: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        genres: z.array(z.any()).exactOptional(),
        homepage: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [225491] })
          .exactOptional(),
        in_production: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        languages: z.array(z.any()).exactOptional(),
        last_air_date: z
          .string()
          .meta({ examples: ['2023-04-21'] })
          .exactOptional(),
        last_episode_to_air: z
          .object({
            id: z
              .int()
              .default(0)
              .meta({ examples: [4398801] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Episode 8'] })
              .exactOptional(),
            overview: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            vote_average: z
              .int()
              .default(0)
              .meta({ examples: [0] })
              .exactOptional(),
            vote_count: z
              .int()
              .default(0)
              .meta({ examples: [0] })
              .exactOptional(),
            air_date: z
              .string()
              .meta({ examples: ['2023-04-21'] })
              .exactOptional(),
            episode_number: z
              .int()
              .default(0)
              .meta({ examples: [8] })
              .exactOptional(),
            production_code: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            runtime: z.any().exactOptional(),
            season_number: z
              .int()
              .default(0)
              .meta({ examples: [1] })
              .exactOptional(),
            show_id: z
              .int()
              .default(0)
              .meta({ examples: [225491] })
              .exactOptional(),
            still_path: z.any().exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['妖怪传'] })
          .exactOptional(),
        next_episode_to_air: z.any().exactOptional(),
        networks: z.array(z.any()).exactOptional(),
        number_of_episodes: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        number_of_seasons: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        origin_country: z.array(z.string().meta({ examples: ['CN'] })).exactOptional(),
        original_language: z
          .string()
          .meta({ examples: ['zh'] })
          .exactOptional(),
        original_name: z
          .string()
          .meta({ examples: ['妖怪传'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        popularity: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        poster_path: z.any().exactOptional(),
        production_companies: z.array(z.any()).exactOptional(),
        production_countries: z.array(z.any()).exactOptional(),
        seasons: z
          .array(
            z.object({
              air_date: z.any().exactOptional(),
              episode_count: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [338956] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Season 1'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              poster_path: z.any().exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        spoken_languages: z.array(z.any()).exactOptional(),
        status: z
          .string()
          .meta({ examples: ['Returning Series'] })
          .exactOptional(),
        tagline: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['Scripted'] })
          .exactOptional(),
        vote_average: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        vote_count: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdLists: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/lists',
      summary: 'Lists',
      description: 'Get the lists that a TV series has been added to.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
              favorite_count: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [8257231] })
                .exactOptional(),
              item_count: z
                .int()
                .default(0)
                .meta({ examples: [182] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Done'] })
                .exactOptional(),
              poster_path: z.any().exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [96] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1906] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/recommendations',
      summary: 'Recommendations',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1396] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Breaking Bad'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] })
                .exactOptional(),
              media_type: z
                .string()
                .meta({ examples: ['tv'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [292.904] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2008-01-20'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.878] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [11544] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['US'] })).exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [2] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [40] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdReviews: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/reviews',
      summary: 'Reviews',
      description: 'Get the reviews that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              author: z
                .string()
                .meta({ examples: ['lmao7'] })
                .exactOptional(),
              author_details: z
                .object({
                  name: z
                    .string()
                    .meta({ examples: ['lmao7'] })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({ examples: ['lmao7'] })
                    .exactOptional(),
                  avatar_path: z
                    .string()
                    .meta({ examples: ['/ekmYOUU4tfx9zGGadjRdE7UPce.jpg'] })
                    .exactOptional(),
                  rating: z
                    .int()
                    .default(0)
                    .meta({ examples: [9] })
                    .exactOptional(),
                })
                .exactOptional(),
              content: z
                .string()
                .meta({
                  examples: [
                    "I started watching when it came out as I heard that fans of LOTR also liked this. I stopped watching after Season 1 as I was devastated lol kinda. Only 2015 I decided to continue watching and got addicted like it seemed complicated at first, too many stories and characters. I even used a guide from internet like family tree per house while watching or GOT wiki so I can have more background on the characters. For a TV series, this show can really take you to a different world and never knowing what will happen. It is very daring that any time anybody can just die (I learned not to be attached and have accepted that they will all die so I won't be devastated hehe). I have never read the books but the show is entertaining and you will really root for your faves and really hate on those you hate. \r\n\r\nFantasy, action, drama, comedy, love...and lots of surprises!",
                  ],
                })
                .exactOptional(),
              created_at: z
                .string()
                .meta({ examples: ['2017-02-20T05:47:28.872Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['58aa82f09251416f92006a3a'] })
                .exactOptional(),
              updated_at: z
                .string()
                .meta({ examples: ['2021-06-23T15:57:54.649Z'] })
                .exactOptional(),
              url: z
                .string()
                .meta({ examples: ['https://www.themoviedb.org/review/58aa82f09251416f92006a3a'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [11] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdScreenedTheatrically: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/screened_theatrically',
      summary: 'Screened Theatrically',
      description: 'Get the seasons and episodes that have screened theatrically.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [1159054] })
                .exactOptional(),
              episode_number: z
                .int()
                .default(0)
                .meta({ examples: [10] })
                .exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSimilar: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/similar',
      summary: 'Similar',
      description: 'Get the similar TV shows.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.string(),
        language: z.string().default('en-US').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              backdrop_path: z
                .string()
                .meta({ examples: ['/zcFSvWa34nDn2NcqOPuthyOIBWT.jpg'] })
                .exactOptional(),
              genre_ids: z
                .array(
                  z
                    .int()
                    .default(0)
                    .meta({ examples: [18] }),
                )
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [197063] })
                .exactOptional(),
              origin_country: z.array(z.string().meta({ examples: ['KR'] })).exactOptional(),
              original_language: z
                .string()
                .meta({ examples: ['ko'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['종이달'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "A thriller drama about Yoo I-hwa, a stay-at-home mom living her comfortable and contented life without desires, but to her husband's indifference. While working as a bank contract employee, she unexpectedly touches money from VIP clients and gradually falls into an irreversible collapse.",
                  ],
                })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [12.299] })
                .exactOptional(),
              poster_path: z
                .string()
                .meta({ examples: ['/xXWynVdMGyJXBUDvIN27AXM3iJJ.jpg'] })
                .exactOptional(),
              first_air_date: z
                .string()
                .meta({ examples: ['2023-04-10'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Pale Moon'] })
                .exactOptional(),
              vote_average: z
                .int()
                .default(0)
                .meta({ examples: [7] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        total_pages: z
          .int()
          .default(0)
          .meta({ examples: [82] })
          .exactOptional(),
        total_results: z
          .int()
          .default(0)
          .meta({ examples: [1639] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/translations',
      summary: 'Translations',
      description: 'Get the translations that have been added to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['SA'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['ar'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['العربية'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Arabic'] })
                .exactOptional(),
              data: z
                .object({
                  name: z
                    .string()
                    .meta({ examples: ['صراع العروش'] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'تتقاتل سبع عائلات نبيلة من أجل السيطرة على أرض - ويستيروس - الأسطورية. الاحتكاك بين العوائل يؤدي إلى حرب واسعة النطاق.  في حين يستيقظ الشر القديم في أقصى الشمال. وفي خضم الحرب، نظام عسكري مهمَل - حرس الليل - هم كل ما يقف بين عالم الإنسان والأهوال الجليدية.',
                      ],
                    })
                    .exactOptional(),
                  homepage: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  tagline: z
                    .string()
                    .meta({ examples: ['الشتاء قادم'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Inside Game of Thrones: A Story in Camera Work – BTS (HBO)'] })
                .exactOptional(),
              key: z
                .string()
                .meta({ examples: ['y2ZJ3lTaREY'] })
                .exactOptional(),
              site: z
                .string()
                .meta({ examples: ['YouTube'] })
                .exactOptional(),
              size: z
                .int()
                .default(0)
                .meta({ examples: [1080] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Behind the Scenes'] })
                .exactOptional(),
              official: z
                .boolean()
                .default(true)
                .meta({ examples: [true] })
                .exactOptional(),
              published_at: z
                .string()
                .meta({ examples: ['2019-03-25T14:00:06.000Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5c999b48c3a36863b73b9d42'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV show.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [1399] })
          .exactOptional(),
        results: z
          .object({
            AE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/y0kyIFElN5sJAsmW8Txj69wzrD2.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [321] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky X'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [23] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/d3ixI1no0EpTj2i7u0Sd2DBXVlG.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [385] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['BINGE'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/pq8p1umEnJjdFAP1nFvNArTR61X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [311] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Be TV Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [15] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/gJ3yVMWouaVj6iHd59TISJ1TlM5.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [230] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Crave'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/sHP8XLo4Ac4WMbziRyAdRQdb76q.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [210] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [22] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/MiVcYLkztM6qqLeVSYWHFCUcXx.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['WOW'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/cDzkhgvozSr4GW2aRdV22uDuFpw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [339] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Movistar Play'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ES: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/loOaayvNiLnD0zKl70TO2L5vlAL.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1870] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Pass Warner Amazon Channel'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [95] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GF: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GF',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GQ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [40] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [34] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [22] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ID: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [14] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/2pCbao1J9s0DMak2KKnEzmzHni8.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [130] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IQ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/cksgBjTHV3rzAVaO2zUyS1mH4Ke.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [40] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Chili'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JP: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/npg1OiBidQSndMsBZwgEPOYU6Jq.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [84] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['U-NEXT'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            KE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            KR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [356] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['wavve'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [553] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Telia Play'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [15] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MD: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [26] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MX: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [14] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [47] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/od4YNSSLgOP3p8EtQTnEYfrPa77.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [273] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Neon TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/l5Wxbsgral716BOtZsGyPVNn8GC.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [250] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Horizon'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bZNXgd8fwVTD68aAGlElkpAtu7b.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [549] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['IPLA'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [17] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PS',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [17] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [32] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/w1T8s7FqakcfucR8cgOvbe6UeXN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [115] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Okko'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ads: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/3jJtMOIwtvcrCyeRMUvv4wsfhJk.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [577] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['TvIgle'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [22] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [68] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Microsoft Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [37] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SV: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/z3XAGCCbDD3KTZFvc96Ytr3XR56.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [341] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['blutv'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TW: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [425] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [40] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            UG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            US: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                    ],
                  })
                  .exactOptional(),
                free: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            UY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kV8XFGI5OLJKl72dI8DtnKplfFr.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [467] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['DIRECTV GO'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            VE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [384] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  post3TvSeriesIdRating: oc
    .route({
      method: 'POST',
      path: '/3/tv/{series_id}/rating',
      summary: 'Add Rating',
      description: 'Rate a TV show and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  delete3TvSeriesIdRating: oc
    .route({
      method: 'DELETE',
      path: '/3/tv/{series_id}/rating',
      summary: 'Delete Rating',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [13] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was deleted successfully.'] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumber: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}',
      summary: 'Details',
      description: 'Query the details of a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: z
          .string()
          .meta({ examples: ['5256c89f19c2956ff6046d47'] })
          .exactOptional(),
        air_date: z
          .string()
          .meta({ examples: ['2011-04-17'] })
          .exactOptional(),
        episodes: z
          .array(
            z.object({
              air_date: z
                .string()
                .meta({ examples: ['2011-04-17'] })
                .exactOptional(),
              episode_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              episode_type: z
                .string()
                .meta({ examples: ['standard'] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [63056] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Winter Is Coming'] })
                .exactOptional(),
              overview: z
                .string()
                .meta({
                  examples: [
                    "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                  ],
                })
                .exactOptional(),
              production_code: z
                .string()
                .meta({ examples: ['101'] })
                .exactOptional(),
              runtime: z
                .int()
                .default(0)
                .meta({ examples: [62] })
                .exactOptional(),
              season_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              show_id: z
                .int()
                .default(0)
                .meta({ examples: [1399] })
                .exactOptional(),
              still_path: z
                .string()
                .meta({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [8.1] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [396] })
                .exactOptional(),
              crew: z
                .array(
                  z.object({
                    department: z
                      .string()
                      .meta({ examples: ['Directing'] })
                      .exactOptional(),
                    job: z
                      .string()
                      .meta({ examples: ['Director'] })
                      .exactOptional(),
                    credit_id: z
                      .string()
                      .meta({ examples: ['5256c8a219c2956ff6046e77'] })
                      .exactOptional(),
                    adult: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    gender: z
                      .int()
                      .default(0)
                      .meta({ examples: [2] })
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [44797] })
                      .exactOptional(),
                    known_for_department: z
                      .string()
                      .meta({ examples: ['Directing'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Tim Van Patten'] })
                      .exactOptional(),
                    original_name: z
                      .string()
                      .meta({ examples: ['Tim Van Patten'] })
                      .exactOptional(),
                    popularity: z
                      .number()
                      .default(0)
                      .meta({ examples: [0.8004] })
                      .exactOptional(),
                    profile_path: z
                      .string()
                      .meta({ examples: ['/vwcARZBg4PEzOwnPsXdjRWeUVrZ.jpg'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              guest_stars: z
                .array(
                  z.object({
                    character: z
                      .string()
                      .meta({ examples: ['Benjen Stark'] })
                      .exactOptional(),
                    credit_id: z
                      .string()
                      .meta({ examples: ['5256c8b919c2956ff604836a'] })
                      .exactOptional(),
                    order: z
                      .int()
                      .default(0)
                      .meta({ examples: [61] })
                      .exactOptional(),
                    adult: z
                      .boolean()
                      .default(true)
                      .meta({ examples: [false] })
                      .exactOptional(),
                    gender: z
                      .int()
                      .default(0)
                      .meta({ examples: [2] })
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [119783] })
                      .exactOptional(),
                    known_for_department: z
                      .string()
                      .meta({ examples: ['Acting'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Joseph Mawle'] })
                      .exactOptional(),
                    original_name: z
                      .string()
                      .meta({ examples: ['Joseph Mawle'] })
                      .exactOptional(),
                    popularity: z
                      .number()
                      .default(0)
                      .meta({ examples: [0.8932] })
                      .exactOptional(),
                    profile_path: z
                      .string()
                      .meta({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Season 1'] })
          .exactOptional(),
        networks: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [49] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['HBO'] })
                .exactOptional(),
              origin_country: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        overview: z
          .string()
          .meta({
            examples: [
              "Trouble is brewing in the Seven Kingdoms of Westeros. For the driven inhabitants of this visionary world, control of Westeros' Iron Throne holds the lure of great power. But in a land where the seasons can last a lifetime, winter is coming...and beyond the Great Wall that protects them, an ancient evil has returned. In Season One, the story centers on three primary areas: the Stark and the Lannister families, whose designs on controlling the throne threaten a tenuous peace; the dragon princess Daenerys, heir to the former dynasty, who waits just over the Narrow Sea with her malevolent brother Viserys; and the Great Wall--a massive barrier of ice where a forgotten danger is stirring.",
            ],
          })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        poster_path: z
          .string()
          .meta({ examples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'] })
          .exactOptional(),
        season_number: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        vote_average: z
          .number()
          .default(0)
          .meta({ examples: [8.4] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              id: z
                .int()
                .default(0)
                .meta({ examples: [63056] })
                .exactOptional(),
              episode_number: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              rated: z
                .object({
                  value: z
                    .int()
                    .default(0)
                    .meta({ examples: [9] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberAggregateCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/aggregate_credits',
      summary: 'Aggregate Credits',
      description: 'Get the aggregate credits (cast and crew) that have been added to a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [22970] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [30.6] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })
                .exactOptional(),
              roles: z
                .array(
                  z.object({
                    credit_id: z
                      .string()
                      .meta({ examples: ['5256c8b219c2956ff6047cd8'] })
                      .exactOptional(),
                    character: z
                      .string()
                      .meta({ examples: ['Tyrion Lannister'] })
                      .exactOptional(),
                    episode_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [10] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              total_episode_count: z
                .int()
                .default(0)
                .meta({ examples: [10] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [9153] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Art'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Gemma Jackson'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Gemma Jackson'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [0.995] })
                .exactOptional(),
              profile_path: z.any().exactOptional(),
              jobs: z
                .array(
                  z.object({
                    credit_id: z
                      .string()
                      .meta({ examples: ['54eee8b8c3a3686d5e005430'] })
                      .exactOptional(),
                    job: z
                      .string()
                      .meta({ examples: ['Production Design'] })
                      .exactOptional(),
                    episode_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [10] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Art'] })
                .exactOptional(),
              total_episode_count: z
                .int()
                .default(0)
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
      }),
    ),
  get3TvSeasonSeasonIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/season/{season_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        season_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        end_date: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        start_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['episode'] })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['5717c8c69251414cfd00250f'] })
                      .exactOptional(),
                    action: z
                      .string()
                      .meta({ examples: ['updated'] })
                      .exactOptional(),
                    time: z
                      .string()
                      .meta({ examples: ['2016-04-20 18:21:58 UTC'] })
                      .exactOptional(),
                    value: z
                      .object({
                        episode_id: z
                          .int()
                          .default(0)
                          .meta({ examples: [63056] })
                          .exactOptional(),
                        episode_number: z
                          .int()
                          .default(0)
                          .meta({ examples: [1] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [22970] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [30.6] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['Tyrion Lannister'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8b219c2956ff6047cd8'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [1223796] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Frank Doelger'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Frank Doelger'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [0.694] })
                .exactOptional(),
              profile_path: z.any().exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8c419c2956ff604867c'] })
                .exactOptional(),
              department: z
                .string()
                .meta({ examples: ['Production'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Producer'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        freebase_mid: z
          .string()
          .meta({ examples: ['/m/0gmd1gd'] })
          .exactOptional(),
        freebase_id: z
          .string()
          .meta({ examples: ['/m/0gmd1gd'] })
          .exactOptional(),
        tvdb_id: z
          .int()
          .default(0)
          .meta({ examples: [364731] })
          .exactOptional(),
        tvrage_id: z.any().exactOptional(),
        wikidata_id: z
          .string()
          .meta({ examples: ['Q1658029'] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        posters: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [0.667] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [1500] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.514] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [18] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1000] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/translations',
      summary: 'Translations',
      description: 'Get the translations for a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['SA'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['ar'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['العربية'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Arabic'] })
                .exactOptional(),
              data: z
                .object({
                  name: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'سلسلة درامية مبنية على سلسلة روايات لـ جورج آر آر مارتن بعنوان "إيه سونغ أوف آيس أن فاير" والتي حققت مبيعات كبيرة وتتمحور حول الصراعات التي كانت تحدث في العصور الوسطى بين العائلات النبيلة للسيطرة على عرش وستيروس.',
                      ],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'] })
                .exactOptional(),
              key: z
                .string()
                .meta({ examples: ['e0Y8KpQpW8c'] })
                .exactOptional(),
              site: z
                .string()
                .meta({ examples: ['YouTube'] })
                .exactOptional(),
              size: z
                .int()
                .default(0)
                .meta({ examples: [1080] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Recap'] })
                .exactOptional(),
              official: z
                .boolean()
                .default(true)
                .meta({ examples: [true] })
                .exactOptional(),
              published_at: z
                .string()
                .meta({ examples: ['2015-05-19T16:31:23.000Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5ce71a920e0a265ac0cfe497'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberWatchProviders: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/watch/providers',
      summary: 'Watch Providers',
      description: 'Get the list of streaming providers we have for a TV season.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        results: z
          .object({
            AD: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AD',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [24] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/nr5UBW4IGKgBwmhpTMOfcvnX2vX.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [467] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['DIRECTV GO'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [12] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            AU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/fejdSG7TwNQ5E0p6u7A6LVs280R.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [134] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Foxtel Now'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [23] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [33] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kwftIxtjuCAROIcdd53UEjzSmca.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1857] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Telenet'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [21] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [24] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            BZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ewOptMVIYcOadMGGJz8DJueH2bH.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [230] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Crave'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Google Play Movies'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ytApMa9fThUQUFTn696AeNBrB8f.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [210] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [19] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            CZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/489t5n9o1KhH7voGNQkrXT7vBKV.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1939] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Lepsi TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [26] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Go'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [8] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            DO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/tRNA2CRgA4XHvd7Mx9dH3sFtDVb.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [339] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['MovistarTV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            EG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [20] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ES: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/f6TRLB3H4jDpFEZ0z2KWSSvu1SB.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [149] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Movistar Plus+ Ficción Total '] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [32] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/eglAxQEXSO13p6gNf3HKymrIu7y.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [540] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Elisa Viihde'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [18] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [54] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            FR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [78] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Apple TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Now TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [43] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GG',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [84] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GQ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            GY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [38] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [33] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            HU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ID: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Now TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [130] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Sky Store'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [9] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IN',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kVqjgpcwvDJOhCupjcLzwwtOp52.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [2336] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['JioHotstar'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IQ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            IT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [33] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Now TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [22] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            JP: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/a5T7vNaGvoeckYO6rQkHolvyYf4.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [84] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['U-NEXT'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [2] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                rent: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            KE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LB: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            LC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MD: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [25] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ME: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ME',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [26] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ML: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ML',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MX: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [5] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            MZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [19] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [21] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [13] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [34] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [48] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/3ZigBD8WTEPcEHAvMWiJGUsv5u4.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [578] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Strim'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            NZ: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [59] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/iscLKFDwQlr0BAgVDBcuRapLiwC.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [273] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Neon TV'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            OM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=OM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [32] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PL: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jhMNVBV2UocEGepRkr9oFPD7Gpb.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [505] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Player'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [43] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [32] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            PY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            QA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=QA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RO: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [23] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RS: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            RU: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/5z8dpQN27kybhn21EVLZcJPpMEo.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [115] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Okko'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [629] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['OSN+'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [20] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                    ],
                  })
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [39] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [44] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SG: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [31] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SI: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [28] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SK: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [37] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SN: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            SV: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TC: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TC',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TD: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TD',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TH: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [30] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TR: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [29] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TT: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TW: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [38] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            US: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [11] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                buy: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [10] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['Amazon Video'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [6] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            UY: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [3] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            VE: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [1899] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['HBO Max'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [27] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZA: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [4] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZM: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [7] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            ZW: z
              .object({
                link: z
                  .string()
                  .meta({
                    examples: [
                      'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZW',
                    ],
                  })
                  .exactOptional(),
                flatrate: z
                  .array(
                    z.object({
                      logo_path: z
                        .string()
                        .meta({ examples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'] })
                        .exactOptional(),
                      provider_id: z
                        .int()
                        .default(0)
                        .meta({ examples: [55] })
                        .exactOptional(),
                      provider_name: z
                        .string()
                        .meta({ examples: ['ShowMax'] })
                        .exactOptional(),
                      display_priority: z
                        .int()
                        .default(0)
                        .meta({ examples: [0] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}',
      summary: 'Details',
      description: 'Query the details of a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        append_to_response: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        air_date: z
          .string()
          .meta({ examples: ['2011-04-17'] })
          .exactOptional(),
        crew: z
          .array(
            z.object({
              department: z
                .string()
                .meta({ examples: ['Directing'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Director'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8a219c2956ff6046e77'] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [44797] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Directing'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Timothy Van Patten'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Timothy Van Patten'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [7.775] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        episode_number: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        guest_stars: z
          .array(
            z.object({
              character: z
                .string()
                .meta({ examples: ['Benjen Stark'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8b919c2956ff604836a'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [62] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [119783] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Joseph Mawle'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Joseph Mawle'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [6.758] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Winter Is Coming'] })
          .exactOptional(),
        overview: z
          .string()
          .meta({
            examples: [
              "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
            ],
          })
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [63056] })
          .exactOptional(),
        production_code: z
          .string()
          .meta({ examples: ['101'] })
          .exactOptional(),
        runtime: z
          .int()
          .default(0)
          .meta({ examples: [62] })
          .exactOptional(),
        season_number: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        still_path: z
          .string()
          .meta({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })
          .exactOptional(),
        vote_average: z
          .number()
          .default(0)
          .meta({ examples: [7.8] })
          .exactOptional(),
        vote_count: z
          .int()
          .default(0)
          .meta({ examples: [286] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states',
      summary: 'Account States',
      description: 'Get the rating, watchlist and favourite status.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        session_id: z.string().exactOptional(),
        guest_session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [550] })
          .exactOptional(),
        favorite: z
          .boolean()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        rated: z
          .object({
            value: z
              .int()
              .default(0)
              .meta({ examples: [9] })
              .exactOptional(),
          })
          .exactOptional(),
        watchlist: z
          .boolean()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
  get3TvEpisodeEpisodeIdChanges: oc
    .route({
      method: 'GET',
      path: '/3/tv/episode/{episode_id}/changes',
      summary: 'Changes',
      description: 'Get the recent changes for a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['production_code'] })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['54bd9ed7c3a3686c6b00da66'] })
                      .exactOptional(),
                    action: z
                      .string()
                      .meta({ examples: ['added'] })
                      .exactOptional(),
                    time: z
                      .string()
                      .meta({ examples: ['2015-01-20 00:18:31 UTC'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['101'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits',
      summary: 'Credits',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        cast: z
          .array(
            z.object({
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [22970] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Peter Dinklage'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [30.6] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'] })
                .exactOptional(),
              character: z
                .string()
                .meta({ examples: ['Tyrion Lannister'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8b219c2956ff6047cd8'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [0] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        crew: z
          .array(
            z.object({
              department: z
                .string()
                .meta({ examples: ['Directing'] })
                .exactOptional(),
              job: z
                .string()
                .meta({ examples: ['Director'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8a219c2956ff6046e77'] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [44797] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Directing'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Timothy Van Patten'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Timothy Van Patten'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [8.292] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        guest_stars: z
          .array(
            z.object({
              character: z
                .string()
                .meta({ examples: ['Benjen Stark'] })
                .exactOptional(),
              credit_id: z
                .string()
                .meta({ examples: ['5256c8b919c2956ff604836a'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [62] })
                .exactOptional(),
              adult: z
                .boolean()
                .default(true)
                .meta({ examples: [false] })
                .exactOptional(),
              gender: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              id: z
                .int()
                .default(0)
                .meta({ examples: [119783] })
                .exactOptional(),
              known_for_department: z
                .string()
                .meta({ examples: ['Acting'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Joseph Mawle'] })
                .exactOptional(),
              original_name: z
                .string()
                .meta({ examples: ['Joseph Mawle'] })
                .exactOptional(),
              popularity: z
                .number()
                .default(0)
                .meta({ examples: [8.559] })
                .exactOptional(),
              profile_path: z
                .string()
                .meta({ examples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .int()
          .default(0)
          .meta({ examples: [63056] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids',
      summary: 'External IDs',
      description: 'Get a list of external IDs that have been added to a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [63056] })
          .exactOptional(),
        imdb_id: z
          .string()
          .meta({ examples: ['tt1480055'] })
          .exactOptional(),
        freebase_mid: z
          .string()
          .meta({ examples: ['/m/0gmc6ph'] })
          .exactOptional(),
        freebase_id: z
          .string()
          .meta({ examples: ['/en/winter_is_coming'] })
          .exactOptional(),
        tvdb_id: z
          .int()
          .default(0)
          .meta({ examples: [3254641] })
          .exactOptional(),
        tvrage_id: z
          .int()
          .default(0)
          .meta({ examples: [1065008299] })
          .exactOptional(),
        wikidata_id: z
          .string()
          .meta({ examples: ['Q2614622'] })
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images',
      summary: 'Images',
      description: 'Get the images that belong to a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_image_language: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [63056] })
          .exactOptional(),
        stills: z
          .array(
            z.object({
              aspect_ratio: z
                .number()
                .default(0)
                .meta({ examples: [1.778] })
                .exactOptional(),
              height: z
                .int()
                .default(0)
                .meta({ examples: [1080] })
                .exactOptional(),
              iso_639_1: z.any().exactOptional(),
              file_path: z
                .string()
                .meta({ examples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] })
                .exactOptional(),
              vote_average: z
                .number()
                .default(0)
                .meta({ examples: [5.454] })
                .exactOptional(),
              vote_count: z
                .int()
                .default(0)
                .meta({ examples: [3] })
                .exactOptional(),
              width: z
                .int()
                .default(0)
                .meta({ examples: [1920] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations',
      summary: 'Translations',
      description: 'Get the translations that have been added to a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [63056] })
          .exactOptional(),
        translations: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['SA'] })
                .exactOptional(),
              iso_639_1: z
                .string()
                .meta({ examples: ['ar'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['العربية'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Arabic'] })
                .exactOptional(),
              data: z
                .object({
                  name: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  overview: z
                    .string()
                    .meta({
                      examples: [
                        'خلف باب واسع من الجليد في شمالي وستيروس هناك شيء يحدث. تتلقى عائلة ستارك التي من وينترفيل زيارة من العائلة المالكة، بينما يشكل أمير عائلة تارغارين المنفي تحالفاً جديداً للسيطرة على العرش من جديد.',
                      ],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos: oc
    .route({
      method: 'GET',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos',
      summary: 'Videos',
      description: 'Get the videos that belong to a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_video_language: z.string().exactOptional(),
        language: z.string().default('en-US').exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .int()
          .default(0)
          .meta({ examples: [3624] })
          .exactOptional(),
        results: z
          .array(
            z.object({
              iso_639_1: z
                .string()
                .meta({ examples: ['en'] })
                .exactOptional(),
              iso_3166_1: z
                .string()
                .meta({ examples: ['US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'] })
                .exactOptional(),
              key: z
                .string()
                .meta({ examples: ['e0Y8KpQpW8c'] })
                .exactOptional(),
              site: z
                .string()
                .meta({ examples: ['YouTube'] })
                .exactOptional(),
              size: z
                .int()
                .default(0)
                .meta({ examples: [1080] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['Recap'] })
                .exactOptional(),
              official: z
                .boolean()
                .default(true)
                .meta({ examples: [true] })
                .exactOptional(),
              published_at: z
                .string()
                .meta({ examples: ['2015-05-19T16:31:23.000Z'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['5ce71a920e0a265ac0cfe497'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: oc
    .route({
      method: 'POST',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
      summary: 'Add Rating',
      description: 'Rate a TV episode and save it to your rated list.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
        RAW_BODY: z.string(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['Success.'] })
          .exactOptional(),
      }),
    ),
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: oc
    .route({
      method: 'DELETE',
      path: '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
      summary: 'Delete Rating',
      description: 'Delete your rating on a TV episode.',
      successDescription: '200',
    })
    .input(
      z.object({
        series_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        season_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        episode_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        guest_session_id: z.string().exactOptional(),
        session_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status_code: z
          .int()
          .default(0)
          .meta({ examples: [13] })
          .exactOptional(),
        status_message: z
          .string()
          .meta({ examples: ['The item/record was deleted successfully.'] })
          .exactOptional(),
      }),
    ),
  get3TvEpisodeGroupTvEpisodeGroupId: oc
    .route({
      method: 'GET',
      path: '/3/tv/episode_group/{tv_episode_group_id}',
      summary: 'Details',
      description: 'Get the details of a TV episode group.',
      successDescription: '200',
    })
    .input(z.object({ tv_episode_group_id: z.string() }))
    .output(
      z.object({
        description: z
          .string()
          .meta({ examples: ["Comedians in Cars organized in Netflix's collections."] })
          .exactOptional(),
        episode_count: z
          .int()
          .default(0)
          .meta({ examples: [83] })
          .exactOptional(),
        group_count: z
          .int()
          .default(0)
          .meta({ examples: [6] })
          .exactOptional(),
        groups: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['5acf93efc3a368739a0000a9'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['First Cup'] })
                .exactOptional(),
              order: z
                .int()
                .default(0)
                .meta({ examples: [1] })
                .exactOptional(),
              episodes: z
                .array(
                  z.object({
                    air_date: z
                      .string()
                      .meta({ examples: ['2015-06-17'] })
                      .exactOptional(),
                    episode_number: z
                      .int()
                      .default(0)
                      .meta({ examples: [3] })
                      .exactOptional(),
                    id: z
                      .int()
                      .default(0)
                      .meta({ examples: [1078262] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        examples: ["Jim Carrey: We Love Breathing What You're Burning, Baby"],
                      })
                      .exactOptional(),
                    overview: z
                      .string()
                      .meta({
                        examples: [
                          'Jerry’s full of testosterone as he steps into a ‘76 Lamborghini Countach with Jim Carrey, who’s between a three-week cleanse and a five-day silent retreat. After coffee, it’s off to Carrey’s studio to study a portrait of a gorilla with a machine gun. Wow.',
                        ],
                      })
                      .exactOptional(),
                    production_code: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    runtime: z.any().exactOptional(),
                    season_number: z
                      .int()
                      .default(0)
                      .meta({ examples: [6] })
                      .exactOptional(),
                    show_id: z
                      .int()
                      .default(0)
                      .meta({ examples: [59717] })
                      .exactOptional(),
                    still_path: z
                      .string()
                      .meta({ examples: ['/aOyE420zuFq9zWtEWjIccAiTrzU.jpg'] })
                      .exactOptional(),
                    vote_average: z
                      .number()
                      .default(0)
                      .meta({ examples: [7.4] })
                      .exactOptional(),
                    vote_count: z
                      .int()
                      .default(0)
                      .meta({ examples: [5] })
                      .exactOptional(),
                    order: z
                      .int()
                      .default(0)
                      .meta({ examples: [0] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              locked: z
                .boolean()
                .default(true)
                .meta({ examples: [true] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['5acf93e60e0a26346d0000ce'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Netflix Collections'] })
          .exactOptional(),
        network: z
          .object({
            id: z
              .int()
              .default(0)
              .meta({ examples: [213] })
              .exactOptional(),
            logo_path: z
              .string()
              .meta({ examples: ['/wwemzKWzjKYJFfCeiB57q3r4Bcm.png'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Netflix'] })
              .exactOptional(),
            origin_country: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .int()
          .default(0)
          .meta({ examples: [4] })
          .exactOptional(),
      }),
    ),
  get3WatchProvidersRegions: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/regions',
      summary: 'Available Regions',
      description: 'Get the list of the countries we have watch provider (OTT/streaming) data for.',
      successDescription: '200',
    })
    .input(z.object({ language: z.string().default('en-US').exactOptional() }))
    .output(
      z.object({
        results: z
          .array(
            z.object({
              iso_3166_1: z
                .string()
                .meta({ examples: ['AD'] })
                .exactOptional(),
              english_name: z
                .string()
                .meta({ examples: ['Andorra'] })
                .exactOptional(),
              native_name: z
                .string()
                .meta({ examples: ['Andorra'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3WatchProvidersMovie: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/movie',
      summary: 'Movie Providers',
      description: 'Get the list of streaming providers we have for movies.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        watch_region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              display_priorities: z
                .object({
                  CA: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  AE: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  AR: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  AT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  AU: z
                    .int()
                    .default(0)
                    .meta({ examples: [10] })
                    .exactOptional(),
                  BE: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  BO: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  BR: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  BG: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  CH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  CL: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  CO: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  CR: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  CZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  DE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  DK: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  EC: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  EE: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  EG: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  ES: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  FI: z
                    .int()
                    .default(0)
                    .meta({ examples: [10] })
                    .exactOptional(),
                  FR: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  GB: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  GR: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  GT: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  HK: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  HN: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  HU: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  ID: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  IE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  IN: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  IT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  JP: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  LT: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  LV: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  MX: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  MY: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  NL: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  NO: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  NZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PE: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  PH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PL: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  PT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PY: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  RU: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  SA: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  SE: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  SG: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  SK: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  TH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  TR: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  TW: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  US: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  VE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  ZA: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  SI: z
                    .int()
                    .default(0)
                    .meta({ examples: [31] })
                    .exactOptional(),
                  CV: z
                    .int()
                    .default(0)
                    .meta({ examples: [13] })
                    .exactOptional(),
                  GH: z
                    .int()
                    .default(0)
                    .meta({ examples: [17] })
                    .exactOptional(),
                  MU: z
                    .int()
                    .default(0)
                    .meta({ examples: [15] })
                    .exactOptional(),
                  MZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [16] })
                    .exactOptional(),
                  UG: z
                    .int()
                    .default(0)
                    .meta({ examples: [16] })
                    .exactOptional(),
                  IL: z
                    .int()
                    .default(0)
                    .meta({ examples: [28] })
                    .exactOptional(),
                })
                .exactOptional(),
              display_priority: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                .exactOptional(),
              provider_name: z
                .string()
                .meta({ examples: ['Apple TV'] })
                .exactOptional(),
              provider_id: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  get3WatchProvidersTv: oc
    .route({
      method: 'GET',
      path: '/3/watch/providers/tv',
      summary: 'TV Providers',
      description: 'Get the list of streaming providers we have for TV shows.',
      successDescription: '200',
    })
    .input(
      z.object({
        language: z.string().default('en-US').exactOptional(),
        watch_region: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z
          .array(
            z.object({
              display_priorities: z
                .object({
                  CA: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  AE: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  AR: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  AT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  AU: z
                    .int()
                    .default(0)
                    .meta({ examples: [10] })
                    .exactOptional(),
                  BE: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  BO: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  BR: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  BG: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  CH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  CL: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  CO: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  CR: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  CZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  DE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  DK: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  EC: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  EE: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  EG: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  ES: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  FI: z
                    .int()
                    .default(0)
                    .meta({ examples: [10] })
                    .exactOptional(),
                  FR: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  GB: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  GR: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  GT: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  HK: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  HN: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  HU: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  ID: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  IE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  IN: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  IT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  JP: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  LT: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  LV: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  MX: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  MY: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  NL: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  NO: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  NZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PE: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  PH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PL: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  PT: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  PY: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  RU: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  SA: z
                    .int()
                    .default(0)
                    .meta({ examples: [1] })
                    .exactOptional(),
                  SE: z
                    .int()
                    .default(0)
                    .meta({ examples: [8] })
                    .exactOptional(),
                  SG: z
                    .int()
                    .default(0)
                    .meta({ examples: [5] })
                    .exactOptional(),
                  SK: z
                    .int()
                    .default(0)
                    .meta({ examples: [3] })
                    .exactOptional(),
                  TH: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  TR: z
                    .int()
                    .default(0)
                    .meta({ examples: [6] })
                    .exactOptional(),
                  TW: z
                    .int()
                    .default(0)
                    .meta({ examples: [7] })
                    .exactOptional(),
                  US: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  VE: z
                    .int()
                    .default(0)
                    .meta({ examples: [4] })
                    .exactOptional(),
                  ZA: z
                    .int()
                    .default(0)
                    .meta({ examples: [2] })
                    .exactOptional(),
                  SI: z
                    .int()
                    .default(0)
                    .meta({ examples: [31] })
                    .exactOptional(),
                  CV: z
                    .int()
                    .default(0)
                    .meta({ examples: [13] })
                    .exactOptional(),
                  GH: z
                    .int()
                    .default(0)
                    .meta({ examples: [17] })
                    .exactOptional(),
                  MU: z
                    .int()
                    .default(0)
                    .meta({ examples: [15] })
                    .exactOptional(),
                  MZ: z
                    .int()
                    .default(0)
                    .meta({ examples: [16] })
                    .exactOptional(),
                  UG: z
                    .int()
                    .default(0)
                    .meta({ examples: [16] })
                    .exactOptional(),
                  IL: z
                    .int()
                    .default(0)
                    .meta({ examples: [28] })
                    .exactOptional(),
                })
                .exactOptional(),
              display_priority: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
              logo_path: z
                .string()
                .meta({ examples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'] })
                .exactOptional(),
              provider_name: z
                .string()
                .meta({ examples: ['Apple TV'] })
                .exactOptional(),
              provider_id: z
                .int()
                .default(0)
                .meta({ examples: [2] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
}
