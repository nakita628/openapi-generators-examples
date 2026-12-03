import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const _3Router = t.router({
  get3Authentication: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          avatar: Schema.optionalKey(
            Schema.Struct({
              gravatar: Schema.optionalKey(
                Schema.Struct({
                  hash: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['c9e9fc152ee756a900db85757c29815d'],
                    }),
                  ),
                }),
              ),
              tmdb: Schema.optionalKey(
                Schema.Struct({
                  avatar_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xy44UvpbTgzs9kWmp4C3fEaCl5h.png'],
                    }),
                  ),
                }),
              ),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [548] }),
          iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CA'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Travis Bell'] })),
          include_adult: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
          username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['travisbell'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdFavorite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdWatchlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/se5Hxz7PArQZOG3Nx2bpfOhLhtV.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9806] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Incredibles'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Bob Parr has given up his superhero days to log in time as an insurance adjuster and raise his three children with his formerly heroic wife in suburbia. But when he receives a mysterious assignment, it's time to get back into costume.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [71.477] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2004-10-27'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Incredibles'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.702] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [16162] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [4] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [80] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1396] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [292.904] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2008-01-20'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.878] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [11548] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [4] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [68] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              favorite_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [120174] }),
              item_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              list_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Test Alpha Sort'] }),
              ),
              poster_path: Schema.optionalKey(Schema.Unknown),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [12] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [120] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['The Lord of the Rings: The Fellowship of the Ring'],
                }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator. Along the way, a fellowship is formed to protect the ringbearer and make sure that the ring arrives at its final destination: Mt. Doom, the only place where it can be destroyed.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [84.737] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2001-12-18'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['The Lord of the Rings: The Fellowship of the Ring'],
                }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.396] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22579] }),
              rating: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [8] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [47] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [940] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/2yZXtM2Kky1Sy0kachbDlwybl3y.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10765] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1705] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Fringe'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'FBI Special Agent Olivia Dunham, brilliant but formerly institutionalized scientist Walter Bishop and his scheming, reluctant son Peter uncover a deadly mystery involving a series of unbelievable events and realize they may be a part of a larger, more disturbing pattern that blurs the line between science fiction and technology.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [151.906] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/sY9hg5dLJ93RJOyKEiu1nAtBRND.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2008-09-09'] }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fringe'] })),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.109] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2050] }),
              rating: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [15] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [290] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTvEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2013-10-17'] }),
              ),
              episode_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [64782] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Workplace Proximity'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Amy starts working at Caltech which causes friction with Sheldon. Howard agrees with Sheldon who mentions this to Bernadette causing a big fight for the Wolowitzes.',
                  ],
                }),
              ),
              production_code: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['4X5305'] }),
              ),
              runtime: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22] }),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [7] }),
              show_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1418] }),
              still_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/k8atjbd5gAsntuhbPnFpvnvo0qn.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.242] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [31] }),
              rating: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [8] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [186] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/rgNzvSagnlc32TuMEBa529QFIig.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [878] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [76726] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Chronicle'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Three high school students make an incredible discovery, leading to their developing uncanny powers beyond their understanding. As they learn to control their abilities and use them to their advantage, their lives start to spin out of control, and their darker sides begin to take over.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [37.148] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/xENglsVIIWEEhhB5lgpy33tGcKI.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2012-02-01'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Chronicle'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.822] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [4741] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [34] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [677] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          session_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/7phlGHRupo38EnuwmkAHdNUqov3.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [35] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [58932] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Crazy Ones'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "The Crazy Ones is an American situation comedy series created by David E. Kelley that stars Robin Williams and Sarah Michelle Gellar. The single-camera project premiered on CBS on September 26, 2013, as part of the 2013–14 American television season as a Thursday night 9 pm entry. Bill D'Elia, Dean Lorey, Jason Winer, John Montgomery and Mark Teitelbaum serve as executive producers for 20th Century Fox Television.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.939] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/s2e7hTrdmNUaJDf0yDP5b4AHvrD.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2013-09-26'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Crazy Ones'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.176] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [94] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [17] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [325] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationGuestSessionNew: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          guest_session_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1ce82ec1223641636ad4a60b07de3581'] }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2016-08-27 16:26:40 UTC'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationTokenNew: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          expires_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2016-08-26 17:04:39 UTC'] }),
          ),
          request_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ff5c7eeb5a8870efe3cd7fc5c282cffd26800ecd'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionNew: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          session_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['79191836ddaa0da3df76a5ffef6f07ad6ab0c641'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionConvert4: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          session_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2629f70fb498edc263a0adb99118ac41f0053e8c'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationTokenValidateWithLogin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          expires_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-07-24 04:10:26 UTC'] }),
          ),
          request_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1531f1a558c8357ce8990cf887ff196e8f5402ec'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3AuthenticationSession: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ RAW_BODY: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationMovieList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certifications: Schema.Struct({
            AU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['E'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Exempt from classification. Films that are exempt from classification must not contain contentious material (i.e. material that would ordinarily be rated M or higher).',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            BG: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['D'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Prohibited for persons under 16.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
            BR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['14'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Not recommended for minors under fourteen. More violent material, stronger sex references and/or nudity.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
            CA: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
              }),
            ),
            'CA-QC': Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            DE: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Children 12 or older admitted, children between 6 and 11 only when accompanied by parent or a legal guardian.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
              }),
            ),
            DK: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            ES: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['General admission.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            FI: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['K-16'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Over 16 years.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
            FR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TP'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Valid for all audiences.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            GB: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Only those over 15 years are admitted. Nobody younger than 15 can rent or buy a 15-rated VHS, DVD, Blu-ray Disc, UMD or game, or watch a film in the cinema with this rating. Films under this category can contain adult themes, hard drugs, frequent strong language and limited use of very strong language, strong violence and strong sex references, and nudity without graphic detail. Sexual activity may be portrayed but without any strong detail. Sexual violence may be shown if discreet and justified by context.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
              }),
            ),
            HU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['6'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Not recommended below age of 6.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
              }),
            ),
            IN: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Unrestricted Public Exhibition throughout India, suitable for all age groups. Films under this category should not upset children over 4. Such films may contain educational, social or family-oriented themes. Films under this category may also contain fantasy violence and/or mild bad language.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            IT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            LT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            MY: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            NL: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AL'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            NO: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['6'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      '6 years (no restriction for children accompanied by an adult).',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
              }),
            ),
            NZ: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Suitable for general audiences.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            PH: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            PT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Públicos'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'For all the public (especially designed for children under 3 years of age).',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            RU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['6+'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      '(For children above 6) – Unsuitable for children under 6.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
              }),
            ),
            SE: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['11'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Children over the age of 7, who are accompanied by an adult, are admitted to films that have been passed for children from the age of 11.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
              }),
            ),
            US: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['R'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Under 17 requires accompanying parent or adult guardian 21 or older. The parent/guardian is required to stay with the child under 17 through the entire movie, even if the parent gives the child/teenager permission to see the film alone. These films may contain strong profanity, graphic sexuality, nudity, strong violence, horror, gore, and strong drug use. A movie rated R for profanity often has more severe or frequent language than the PG-13 rating would permit. An R-rated movie may have more blood, gore, drug use, nudity, or graphic sexuality than a PG-13 movie would admit.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
            KR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Film suitable for all ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            SK: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['General audience.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            TH: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['P'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Educational.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            MX: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AA'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Informative-only rating: Understandable for children under 7 years.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            ID: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['SU'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            TR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Genel İzleyici Kitlesi'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['General audience.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            AR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ATP'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['For all public.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            GR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['K'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No restrictions.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            TW: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['0+'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Viewing is permitted for audiences of all ages.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            ZA: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Suitable for all.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            SG: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Suitable for all ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            IE: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Suitable for children of school going age (note: children can be enrolled in school from the age of 4).',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            PR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            JP: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['General, suitable for all ages.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            VI: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All ages admitted.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            CH: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            IL: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            HK: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['I'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            MO: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            LV: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            LU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['EA'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationTvList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certifications: Schema.Struct({
            AU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['P'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Programming is intended for younger children 2–11; commercial stations must show at least 30 minutes of P-rated content each weekday and weekends at all times. No advertisements may be shown during P-rated programs.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            BR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['14'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Content suitable for viewers over the age of 14.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
              }),
            ),
            CA: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Exempt'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Shows which are exempt from ratings (such as news and sports programming) will not display an on-screen rating at all.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            'CA-QC': Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['18+'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Only to be viewed by adults and may contain extreme violence and graphic sexual content. It is mostly used for 18+ movies and pornography.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
              }),
            ),
            DE: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Can be aired at any time.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            ES: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            FR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            GB: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'The U symbol stands for Universal. A U film should be suitable for audiences aged four years and over.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            HU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unrated'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Without age restriction.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            KR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Exempt'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'This rating is only for knowledge based game shows; lifestyle shows; documentary shows; news; current topic discussion shows; education/culture shows; sports that excludes MMA or other violent sports; and other programs that Korea Communications Standards Commission recognizes.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            LT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['S'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Intended for adult viewers from the age of 18 (corresponding to the age-appropriate index N-18) and broadcast between 23 (11pm) and 6 (6am) hours; Limited to minors and intended for adult audiences.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
              }),
            ),
            NL: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            PH: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            PT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12AP'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Acompanhamento Parental (may not be suitable for children under 12, parental guidance advised).',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
              }),
            ),
            RU: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['16+'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Only teens the age of 16 or older can watch.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
              }),
            ),
            SK: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['No rating information.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            TH: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ส'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Sor - Educational movies which the public should be encouraged to see.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            US: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TV-MA'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'This program is specifically designed to be viewed by adults and therefore may be unsuitable for children under 17.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
              }),
            ),
            IT: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['T'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All ages admitted.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            FI: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['S'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Allowed at all times.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            MY: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['No age limit. Can be broadcast anytime.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            NZ: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Approved for general viewing.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            NO: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Allowed at all times.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            BG: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unrated'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Can be viewed for each age.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            MX: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AA'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Aimed at children (can be broadcast anytime).'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            IN: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['U'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Viewable for all ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            DK: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Suitable for a general audience.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            SE: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Btl'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            ID: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['SU'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Suitable for general audiences over the age of 2 years.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            TR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Genel İzleyici'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['General audience. Suitable for all ages.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            AR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ATP'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Suitable for all audiences.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            PL: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Positive or neutral view of the world, little to no violence, non-sexual love, and no sexual content.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            MA: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All audiences.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            GR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['K'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Suitable for all ages.'] }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            IL: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['E'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Exempt from classification. This rating is usually applied to live broadcasts.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            TW: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['0+'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Suitable for watching by general audiences.'],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            ZA: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['All'] }),
                ),
                meaning: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'This is a programme/film that does not contain any obscenity, and is suitable for family viewing. A logo must be displayed in the corner of the screen for 30 seconds after each commercial break.',
                    ],
                  }),
                ),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            SG: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
              }),
            ),
            PR: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
            VI: Schema.Array(
              Schema.Struct({
                certification: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['NR'] }),
                ),
                meaning: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                order: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1120293] }),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3] }),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [57] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [5700] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [4037513] }),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [53] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [5292] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [225591] }),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [18] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1763] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Star Wars Collection'] }),
          ),
          original_language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          original_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Star Wars Collection'] }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'An epic space-opera theatrical film series, which depicts the adventures of various characters "a long time ago in a galaxy far, far away…."',
              ],
            }),
          ),
          poster_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/22dj38IckjzEEUZwN1tPU5VJ1qq.jpg'] }),
          ),
          backdrop_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/4z9ijhgEthfRHShoOvMaBlpciXS.jpg'] }),
          ),
          parts: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [11] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [12] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [15.8557] }),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1977-05-25'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.205] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [21522] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.Number.check(Schema.isInt32()),
          include_image_language: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          backdrops: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.778] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1080] }),
              iso_639_1: Schema.optionalKey(Schema.Unknown),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/d8duYyyC9J5T825Hg7grmaabfxQ.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.464] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [30] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1920] }),
            }),
          ),
          posters: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.667] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3000] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/r8Ph5MYXL04Qzu4QBbq2KjqwtkQ.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.516] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [14] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2000] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AE'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ar'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['العربية'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Arabic'] }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                    overview: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                    ),
                    homepage: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                    ),
                  }),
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
  get3CompanyCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ company_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          headquarters: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['San Francisco, California'] }),
          ),
          homepage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://www.lucasfilm.com'] }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          logo_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Lucasfilm Ltd.'] }),
          ),
          origin_country: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ),
          parent_company: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdAlternativeNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ company_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['루카스필름'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ company_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          logos: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2.97979797979798] }),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/o86DbpburjxrqAzEDhXZcyE8pDb.png'],
                }),
              ),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [99] }),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5aa080d6c3a3683fea00011e'] }),
              ),
              file_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['.svg'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.384] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [295] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3Configuration: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          images: Schema.optionalKey(
            Schema.Struct({
              base_url: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['http://image.tmdb.org/t/p/'] }),
              ),
              secure_base_url: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['https://image.tmdb.org/t/p/'] }),
              ),
              backdrop_sizes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['w300'] })),
              ),
              logo_sizes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['w45'] })),
              ),
              poster_sizes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['w92'] })),
              ),
              profile_sizes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['w45'] })),
              ),
              still_sizes: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['w92'] })),
              ),
            }),
          ),
          change_keys: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['adult'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationCountries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AD'] })),
            english_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Andorra'] }),
            ),
            native_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Andorra'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationJobs: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            department: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
            ),
            jobs: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Casting'] })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationLanguages: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bi'] })),
            english_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bislama'] }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationPrimaryTranslations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['af-ZA'] })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationTimezones: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AD'] })),
            zones: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Europe/Andorra'] })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CreditCreditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cast'] })),
          department: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
          ),
          job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Actor'] })),
          media: Schema.Struct({
            adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
              jsonSchemaExamples: [false],
            }),
            backdrop_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg'] }),
            ),
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [100088] }),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['The Last of Us'] }),
            ),
            original_language: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
            ),
            original_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['The Last of Us'] }),
            ),
            overview: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  'Zwanzig Jahre nachdem die moderne Zivilisation zerstört wurde. – Joel, ein abgehärteter Überlebender, wird angeheuert, um Ellie, ein 14-jähriges Mädchen, aus einer bedrückenden Quarantänezone zu schmuggeln. Was als kleiner Job beginnt, wird bald zu einer brutalen, herzzerreißenden Reise, bei der die beiden die USA durchqueren müssen und aufeinander angewiesen sind, um zu überleben.',
                ],
              }),
            ),
            poster_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/igwIPNClQpGVzb61QlGqcpT5zUy.jpg'] }),
            ),
            media_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tv'] })),
            genre_ids: Schema.Array(
              Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [18] }),
            ),
            popularity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
              jsonSchemaExamples: [898.378],
            }),
            first_air_date: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2023-01-15'] }),
            ),
            vote_average: Schema.Number.pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ).annotate({ jsonSchemaExamples: [8.749] }),
            vote_count: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [3341] }),
            origin_country: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
            ),
            character: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Joel Miller'] }),
            ),
            episodes: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            seasons: Schema.Array(
              Schema.Struct({
                air_date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2023-01-15'] }),
                ),
                episode_count: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9] }),
                id: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [144593] }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Staffel 1'] }),
                ),
                overview: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Die 1. Staffel der Endzeit-Horrorserie The Last of Us feierte ihre Premiere am 15. Januar 2023 bei HBO. In Staffel 1 beginnt für den Überlebenden Joel und das Mädchen Ellie eine Reise durch das postapokalyptische Amerika, in dem Plünderer und mutierte Wesen ihnen nach dem Leben trachten.',
                    ],
                  }),
                ),
                poster_path: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['/aUQKIpZZ31KWbpdHMCmaV76u78T.jpg'],
                  }),
                ),
                season_number: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                show_id: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [100088] }),
              }),
            ),
          }),
          media_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tv'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6024a814c0ae36003d59cc3c'] }),
          ),
          person: Schema.Struct({
            adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
              jsonSchemaExamples: [false],
            }),
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [1253360] }),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Pedro Pascal'] }),
            ),
            original_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Pedro Pascal'] }),
            ),
            media_type: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
            ),
            popularity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
              jsonSchemaExamples: [106.095],
            }),
            gender: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [2] }),
            known_for_department: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
            ),
            profile_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/dBOrm29cr7NUrjiDQMTtrTyDpfy.jpg'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certification: Schema.optionalKey(Schema.String),
          'certification.gte': Schema.optionalKey(Schema.String),
          'certification.lte': Schema.optionalKey(Schema.String),
          certification_country: Schema.optionalKey(Schema.String),
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          primary_release_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'primary_release_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'primary_release_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          region: Schema.optionalKey(Schema.String),
          'release_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'release_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort_by: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('popularity.desc'))),
          'vote_average.gte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_average.lte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_count.gte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_count.lte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          watch_region: Schema.optionalKey(Schema.String),
          with_cast: Schema.optionalKey(Schema.String),
          with_companies: Schema.optionalKey(Schema.String),
          with_crew: Schema.optionalKey(Schema.String),
          with_genres: Schema.optionalKey(Schema.String),
          with_keywords: Schema.optionalKey(Schema.String),
          with_origin_country: Schema.optionalKey(Schema.String),
          with_original_language: Schema.optionalKey(Schema.String),
          with_people: Schema.optionalKey(Schema.String),
          with_release_type: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'with_runtime.gte': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'with_runtime.lte': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          with_watch_monetization_types: Schema.optionalKey(Schema.String),
          with_watch_providers: Schema.optionalKey(Schema.String),
          without_companies: Schema.optionalKey(Schema.String),
          without_genres: Schema.optionalKey(Schema.String),
          without_keywords: Schema.optionalKey(Schema.String),
          without_watch_providers: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [640146] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [9272.643] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-02-15'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1856] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [38020] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [760385] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3DiscoverTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'air_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'air_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          first_air_date_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'first_air_date.gte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'first_air_date.lte': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_null_first_air_dates: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          screened_theatrically: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('popularity.desc'))),
          timezone: Schema.optionalKey(Schema.String),
          'vote_average.gte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_average.lte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_count.gte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          'vote_count.lte': Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          watch_region: Schema.optionalKey(Schema.String),
          with_companies: Schema.optionalKey(Schema.String),
          with_genres: Schema.optionalKey(Schema.String),
          with_keywords: Schema.optionalKey(Schema.String),
          with_networks: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          with_origin_country: Schema.optionalKey(Schema.String),
          with_original_language: Schema.optionalKey(Schema.String),
          'with_runtime.gte': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'with_runtime.lte': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          with_status: Schema.optionalKey(Schema.String),
          with_watch_monetization_types: Schema.optionalKey(Schema.String),
          with_watch_providers: Schema.optionalKey(Schema.String),
          without_companies: Schema.optionalKey(Schema.String),
          without_genres: Schema.optionalKey(Schema.String),
          without_keywords: Schema.optionalKey(Schema.String),
          without_watch_providers: Schema.optionalKey(Schema.String),
          with_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-01-23'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9648] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [202250] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PH'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tl'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2684.061] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ujlkQtHAVShWyWTloGU2Vh5Jbo9.jpg'],
                }),
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [7414] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [148265] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3FindExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String,
          external_source: Schema.Literals([
            'imdb_id',
            'facebook_id',
            'instagram_id',
            'tvdb_id',
            'tiktok_id',
            'twitter_id',
            'wikidata_id',
            'youtube_id',
          ]),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [934433] }),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [27] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [853.917] }),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-03-08'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.388] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [708] }),
            }),
          ),
          person_results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          tv_results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          tv_episode_results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          tv_season_results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreMovieList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genres: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [28] }),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Action'] })),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreTvList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          genres: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [10759] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Action & Adventure'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guest_session_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ikR2qy9xJCHX7M8i5rcvuNfdYXs.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [16] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dancer in the Dark'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Selma, a Czech immigrant on the verge of blindness, struggles to make ends meet for herself and her son, who has inherited the same genetic disorder and will suffer the same fate without an expensive operation. When life gets too difficult, Selma learns to cope through her love of musicals, escaping life's troubles - even if just for a moment - by dreaming up little numbers to the rhythmic beats of her surroundings.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [14.684] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/8Wdd3fQfbbQeoSfWpHrDfaFNhBU.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2000-06-30'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dancer in the Dark'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.885] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1549] }),
              rating: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
                jsonSchemaExamples: [8.5],
              }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guest_session_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10765] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1399] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Game of Thrones'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [404.299] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Game of Thrones'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.436] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [21025] }),
              rating: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
                jsonSchemaExamples: [8.5],
              }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTvEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guest_session_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_by: Schema.Literals(['created_at.asc', 'created_at.desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at.asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
              ),
              episode_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [63056] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Winter Is Coming'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                  ],
                }),
              ),
              production_code: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
              ),
              runtime: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [62] }),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              show_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1399] }),
              still_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.843] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [286] }),
              rating: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
                jsonSchemaExamples: [8.5],
              }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyword_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1701] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hero'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordIdMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword_id: Schema.String,
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1701] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3CxUndGhUcZdt1Zggjdb2HkLLQX.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [640146] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Das Superhelden-Duo Scott Lang und Hope Van Dyne erkundet zusammen mit Hopes Eltern Hank Pym und Janet Van Dyne das Quantenreich, interagiert mit seltsamen neuen Kreaturen und begibt sich auf ein Abenteuer, das sie über die Grenzen dessen hinaustreiben wird, was sie für möglich gehalten haben.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [9200.005] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/nA5otwVxAfpBP4PVgeuBk3qHcLY.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-02-15'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2079] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [211] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdAddItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.String,
          RAW_BODY: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [12] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was updated successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListIdItemStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          movie_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          item_present: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.String,
          confirm: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [12] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was updated successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3List: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String, RAW_BODY: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was created successfully.'],
            }),
          ),
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          list_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [5861] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_by: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['travisbell'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'The idea behind this list is to collect the live action comic book movies from within the Marvel franchise.',
              ],
            }),
          ),
          favorite_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          items: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [634649] }),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Spider-Man: No Way Home'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Peter Parker ist demaskiert und kann sein normales Leben nicht mehr von den hohen Einsätzen als Superheld trennen. Als er Doctor Strange um Hilfe bittet, wird die Lage noch gefährlicher und er muss entdecken, was es wirklich bedeutet, Spider-Man zu sein.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [398.217] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/iNKf4D0AzOj9GLq8ZyG3WZaqibL.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2021-12-15'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Spider-Man: No Way Home'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [8] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [17267] }),
            }),
          ),
          item_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [59] }),
          iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['The Marvel Universe'] }),
          ),
          poster_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/coJVIUEOToAEGViuhclM7pXC75R.jpg'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3ListListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [12] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was updated successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdRemoveItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.String,
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [13] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was deleted successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieNowPlaying: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dates: Schema.optionalKey(
            Schema.Struct({
              maximum: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-05-03'] }),
              ),
              minimum: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-03-16'] }),
              ),
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/iJQIbOPm81fPEGKt5BPuZmfnA54.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [16] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [502356] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Super Mario Bros. Movie'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6572.614] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-04-05'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Super Mario Bros. Movie'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1456] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [87] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1734] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MoviePopular: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/gMJngTNfaqCSCqGD4y8lVMZXKDn.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [640146] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8567.865] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-02-15'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Ant-Man and the Wasp: Quantumania'],
                }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1886] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [38029] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [760569] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieTopRated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tmU7GeKVybMWFButWEGl2M4GeiP.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [238] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Godfather'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [100.932] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3bhkrj58Vtu7enYsRolD1fZdja1.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1972-03-14'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Godfather'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.7] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [17806] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [552] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11032] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dates: Schema.optionalKey(
            Schema.Struct({
              maximum: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-05-23'] }),
              ),
              minimum: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-05-04'] }),
              ),
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/7bWxAsNPv9CXHOhZbJVlj2KxgfP.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [27] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [713704] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Evil Dead Rise'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Two sisters find an ancient vinyl that gives birth to bloodthirsty demons that run amok in a Los Angeles apartment building and thrusts them into a primal battle for survival as they face the most nightmarish version of family imaginable.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1696.367] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-04-12'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Evil Dead Rise'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [7] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [207] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [19] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [369] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          append_to_response: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [false],
          }),
          backdrop_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/2w4xG178RpB4MDAIfTkqAuSJzec.jpg'] }),
          ),
          belongs_to_collection: Schema.Struct({
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [10] }),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Star Wars Collection'] }),
            ),
            poster_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/pWVLFh4OuejTpUaDQbB1C4zoS2p.jpg'] }),
            ),
            backdrop_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/iY2ujEY2m68OTTlPFTiHub9joHS.jpg'] }),
            ),
          }),
          budget: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11000000] }),
          genres: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [12] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Adventure'] }),
              ),
            }),
          ),
          homepage: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['http://www.starwars.com/films/star-wars-episode-iv-a-new-hope'],
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11] }),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tt0076759'] }),
          ),
          origin_country: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          ),
          original_language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          original_title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
              ],
            }),
          ),
          popularity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [20.6912],
          }),
          poster_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'] }),
          ),
          production_companies: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tlVSws0RvvtPBwViUyOFAO0vcQS.png'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Lucasfilm Ltd.'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
            }),
          ),
          production_countries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['United States of America'] }),
                ),
              }),
            ),
          ),
          release_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1977-05-25'] }),
          ),
          revenue: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [775398007] }),
          runtime: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [121] }),
          spoken_languages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Released'] })),
          tagline: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['A long time ago in a galaxy far, far away...'],
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] })),
          video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [false],
          }),
          vote_average: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [8.2],
          }),
          vote_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [22061] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAccountStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          guest_session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          rated: Schema.Struct({
            value: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [9] }),
          }),
          watchlist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            { jsonSchemaExamples: [false] },
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAlternativeTitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          titles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['RS'] }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Borilački klub'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['images'] })),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['643197b96dea3a00d4377270'],
                        }),
                      ),
                      action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['added'] }),
                      ),
                      time: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['2023-04-08 16:35:05 UTC'] }),
                      ),
                      iso_639_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      iso_3166_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Struct({
                          poster: Schema.optionalKey(
                            Schema.Struct({
                              file_path: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['/s9ZrHprviFCx3azfWNBtt1LPSnL.jpg'],
                                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [819] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Edward Norton'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Edward Norton'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [26.99] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg'],
                }),
              ),
              cast_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [4] }),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Narrator'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['52fe4250c3a36847f80149f3'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [376] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Arnon Milchan'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Arnon Milchan'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2.931] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/b2hBExX4NnczNAnLuTBF4kmNhZm.jpg'],
                }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['55731b8192514111610027d7'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              job: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Executive Producer'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdExternalIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ movie_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tt0137523'] }),
          ),
          wikidata_id: Schema.optionalKey(Schema.Unknown),
          facebook_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['FightClub'] }),
          ),
          instagram_id: Schema.optionalKey(Schema.Unknown),
          twitter_id: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          include_image_language: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backdrops: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.778] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [800] }),
              iso_639_1: Schema.optionalKey(Schema.Unknown),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.622] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [20] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1422] }),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          logos: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.203] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [79] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['he'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.312] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [411] }),
            }),
          ),
          posters: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.667] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [900] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pt'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.258] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [6] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [600] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdKeywords: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          keywords: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [818] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['based on novel or book'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieLatest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          backdrop_path: Schema.optionalKey(Schema.Unknown),
          belongs_to_collection: Schema.optionalKey(Schema.Unknown),
          budget: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          genres: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          homepage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1119232] }),
          imdb_id: Schema.optionalKey(Schema.Unknown),
          original_language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fr'] }),
          ),
          original_title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['König Charles III'] }),
          ),
          overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          popularity: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          poster_path: Schema.optionalKey(Schema.Unknown),
          production_companies: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          production_countries: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          release_date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          revenue: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          runtime: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          spoken_languages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Released'] })),
          tagline: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['König Charles III'] }),
          ),
          video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          vote_average: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          vote_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Movies I own'] }),
              ),
              favorite_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [8248696] }),
              item_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [409] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              list_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Movies'] }),
              ),
              poster_path: Schema.optionalKey(Schema.Unknown),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [122] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2422] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdReleaseDates: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ movie_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          results: Schema.Array(
            Schema.Struct({
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['BG'] }),
              ),
              release_dates: Schema.Array(
                Schema.Struct({
                  certification: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['c'] }),
                  ),
                  descriptors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  iso_639_1: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [''] }),
                  ),
                  note: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  release_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2012-08-28T00:00:00.000Z'] }),
                  ),
                  type: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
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
  get3MovieMovieIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                author: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Goddard'] }),
                ),
                author_details: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Goddard'] }),
                    ),
                    avatar_path: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          '/https://secure.gravatar.com/avatar/f248ec34f953bc62cafcbdd81fddd6b6.jpg',
                        ],
                      }),
                    ),
                    rating: Schema.optionalKey(Schema.Unknown),
                  }),
                ),
                content: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Pretty awesome movie.  It shows what one crazy person can convince other crazy people to do.  Everyone needs something to believe in.  I recommend Jesus Christ, but they want Tyler Durden.',
                    ],
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2018-06-09T17:51:53.359Z'] }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['5b1c13b9c3a36848f2026384'] }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2021-06-23T15:58:09.421Z'] }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'https://www.themoviedb.org/review/5b1c13b9c3a36848f2026384',
                    ],
                  }),
                ),
              }),
            ),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [8] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3YAldML4EDyoC6RBpzceALigrAZ.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9300] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Orlando'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'England, 1600. Queen Elizabeth I promises Orlando, a young nobleman obsessed with poetry, that she will grant him land and fortune if he agrees to satisfy a very particular request.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.768] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/xvz0qZkXXMq3dH2Revxii8drxWc.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1992-12-11'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Orlando'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.966] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [262] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [364] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [7269] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ movie_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          translations: Schema.Array(
            Schema.Struct({
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['SA'] }),
              ),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ar'] })),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['العربية'] })),
              english_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Arabic'] }),
              ),
              data: Schema.Struct({
                homepage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                overview: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'إدوارد يتعرض لضغوط حتى يصل به الحال إلى أنه لا يستطيع النوم لفتراتٍ طويلة، لكنه يجد بعض السلام في جلسات العلاج النفسي الجماعي، يتعرف إدوارد على أحد الأشخاص وهو (تايلر ديردن) الذي يحرره من تعلقه بالأشياء الذي تستعبده ،ثم يحرره من خوفه من الناس. يقومان معًا بإنشاء نادي القتال الذي يجذب الكثير من الأفراد المحبطين ،الذين يقومون بإخراج طاقة غضبهم وكرههم للعالم في القتال.',
                    ],
                  }),
                ),
                runtime: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [0] }),
                tagline: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          results: Schema.Array(
            Schema.Struct({
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Fight Club (1999) Trailer - Starring Brad Pitt, Edward Norton, Helena Bonham Carter',
                  ],
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['O-b2VfmmbyA'] }),
              ),
              site: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['YouTube'] })),
              size: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [720] }),
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Trailer'] })),
              official: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ jsonSchemaExamples: [false] }),
              published_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2016-03-05T02:03:14.000Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['639d5326be6d88007f170f44'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdWatchProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ movie_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          results: Schema.Struct({
            AE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            AL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            AR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AR',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            AT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            AU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            BA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BA',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            BB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            BE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BE',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            BG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BG',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            BH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BH',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            BO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            BR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            BS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            CA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CA',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/sB5vHrmYmliwUvBwZe8HpXo9r8m.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [305] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Crave Starz'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            CH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [150] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['blue TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [150] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['blue TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            CL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            CO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CO',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            CR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            CV: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CV',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
            }),
            CZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/wTF37o4jOkQfjnWe41gmeuASYZA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [308] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['O2 TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            DE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            DK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DK',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            DO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            EC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EC',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            EE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EE',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            EG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EG',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            ES: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ES',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              ads: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            FI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            FJ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FJ',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            FR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FR',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            GB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            GF: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GF',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            GI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            GR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            GT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            HK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            HN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            HR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HR',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              ads: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xrHrIraInfRXnrz1zHhY1tXJowg.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [572] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['RTL Play'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            HU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            ID: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ID',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [122] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Hotstar'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            IE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IE',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            IL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            IN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            IQ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IQ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            IS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IS',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            IT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            JM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            JO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            JP: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JP',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/g8jqHtXJsMlc8B1Gb0Rt8AvUJMn.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [85] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['dTV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            KR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=KR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [356] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['wavve'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            KW: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=KW',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            LB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            LI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            LT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LT',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [553] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Telia Play'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [15] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            LV: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LV',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            MD: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MD',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [26] }),
                }),
              ),
            }),
            MK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            MT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            MU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MU',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [15] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [15] }),
                }),
              ),
            }),
            MX: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MX',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            MY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [122] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Hotstar'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            MZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MZ',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [16] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [16] }),
                }),
              ),
            }),
            NL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [71] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Pathé Thuis'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/llmnYOyknekZsXtkCaazKjhTLvG.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [71] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Pathé Thuis'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            NO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NO',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            NZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            OM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=OM',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PE',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            PH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/t2yyOv40HZeVlLjYsCsPHnWLk4W.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Netflix'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            PL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/dUeHhim2WUZz8S7EWjv0Ws6anRP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [242] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Meo'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            PY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            QA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=QA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            RO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            RS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            RU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RU',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [113] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Ivi'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [113] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Ivi'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/zLM7f1w2L8TU2Fspzns72m6h3yY.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [501] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Wink'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1000] }),
                }),
              ),
            }),
            SA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            SE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SE',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            SG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            SI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SI',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [35] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Rakuten TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            SK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SK',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            SM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [337] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Disney Plus'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            SV: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SV',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            TH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [122] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Hotstar'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            TR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TR',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            TT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            TW: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TW',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            UG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=UG',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [16] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [16] }),
                }),
              ),
            }),
            US: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=US',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jPXksae158ukMLFhhlNvzsvaEyt.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [257] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['fuboTV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            UY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=UY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            VE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=VE',
                  ],
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            YE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=YE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
            }),
            ZA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ZA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/emthp39XA2YScoYL1p0sdbAH2WA.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Prime Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3MovieMovieIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3MovieMovieIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          movie_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [13] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was deleted successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ network_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          headquarters: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New York City, New York'] }),
          ),
          homepage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://www.hbo.com'] }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [49] }),
          logo_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HBO'] })),
          origin_country: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdAlternativeNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ network_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [49] }),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Home Box Office'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ network_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [49] }),
          logos: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2.425287356321839] }),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'],
                }),
              ),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [174] }),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5a7a67a40e0a26020a000091'] }),
              ),
              file_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['.svg'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.318] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [422] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPopular: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [224513] }),
              known_for: Schema.Array(
                Schema.Struct({
                  adult: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  backdrop_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'],
                    }),
                  ),
                  genre_ids: Schema.Array(
                    Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                      .annotate({ jsonSchemaExamples: [878] }),
                  ),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [335984] }),
                  media_type: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
                  ),
                  original_language: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                  ),
                  original_title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Blade Runner 2049'] }),
                  ),
                  overview: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                      ],
                    }),
                  ),
                  poster_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'],
                    }),
                  ),
                  release_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2017-10-04'] }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Blade Runner 2049'] }),
                  ),
                  video: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  vote_average: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [7.5] }),
                  vote_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11771] }),
                }),
              ),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Ana de Armas'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [343.33] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'],
                }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [500] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10000] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.Number.check(Schema.isInt32()),
          append_to_response: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          also_known_as: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Thomas Jeffrey Hanks'] })),
          ),
          biography: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
              ],
            }),
          ),
          birthday: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1956-07-09'] }),
          ),
          deathday: Schema.optionalKey(Schema.Unknown),
          gender: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2] }),
          homepage: Schema.optionalKey(Schema.Unknown),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['nm0000158'] }),
          ),
          known_for_department: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Tom Hanks'] })),
          place_of_birth: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Concord, California, USA'] }),
          ),
          popularity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [82.989],
          }),
          profile_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.Number.check(Schema.isInt32()),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['biography'] }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['640469b113654500ba4e859a'],
                        }),
                      ),
                      action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['added'] }),
                      ),
                      time: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['2023-03-05 10:06:41 UTC'] }),
                      ),
                      iso_639_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ca'] }),
                      ),
                      iso_3166_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ES'] }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [35] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [62.225] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1994-06-23'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.481] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [24535] }),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['52fe420ec3a36847f800074f'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [99] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [87061] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['fr'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Le Voyage extraordinaire'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.007] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2011-12-08'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Extraordinary Voyage'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.6] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [47] }),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5d818a63d34eb3002c4f8fea'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Crew'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Thanks'] })),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdExternalIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ person_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
          freebase_mid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/m/0bxtg'] }),
          ),
          freebase_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/en/tom_hanks'] }),
          ),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['nm0000158'] }),
          ),
          tvrage_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [14293] }),
          wikidata_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q2263'] }),
          ),
          facebook_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['TomHanks'] }),
          ),
          instagram_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tomhanks'] }),
          ),
          tiktok_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tomhanks'] }),
          ),
          twitter_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tomhanks'] }),
          ),
          youtube_id: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ person_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [287] }),
          profiles: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.666] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [980] }),
              iso_639_1: Schema.optionalKey(Schema.Unknown),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/cckcYc2v0yh1tc9QjRelptcOBko.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.288] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [89] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [653] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonLatest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          also_known_as: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          biography: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          birthday: Schema.optionalKey(Schema.Unknown),
          deathday: Schema.optionalKey(Schema.Unknown),
          gender: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          homepage: Schema.optionalKey(Schema.Unknown),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [4064343] }),
          imdb_id: Schema.optionalKey(Schema.Unknown),
          known_for_department: Schema.optionalKey(Schema.Unknown),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ángel Cruz'] })),
          place_of_birth: Schema.optionalKey(Schema.Unknown),
          popularity: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          profile_path: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdMovieCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [35] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [62.225] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1994-06-23'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.481] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [24535] }),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['52fe420ec3a36847f800074f'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [99] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [87061] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['fr'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Le Voyage extraordinaire'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.007] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2011-12-08'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Extraordinary Voyage'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.6] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [47] }),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5d818a63d34eb3002c4f8fea'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Crew'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Thanks'] })),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTvCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ttvojTMgaIN7U8gqB5LlNqO4vPN.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10767] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1900] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['LIVE with Kelly and Mark'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'A morning talk show with A-list celebrity guests, top-notch performances and one-of-a-kind segments that are unrivaled on daytime television, plus spontaneous, hilarious and unpredictable talk.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [700.508] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/l5y8egG27p2fSTyq8s21SQMmQLy.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1988-09-05'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['LIVE with Kelly and Mark'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.4] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [25] }),
              character: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['52571af019c29571140d5c92'] }),
              ),
              episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/6uMA6EAiwcsCqQJwWgYwtORvE0v.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [35] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2391] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tales from the Crypt'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Cadaverous scream legend the Crypt Keeper is your macabre host for these forays of fright and fun based on the classic E.C. Comics tales from back in the day. So shamble up to the bar and pick your poison. Will it be an insane Santa on a personal slay ride? Honeymooners out to fulfill the "til death do we part" vow ASAP?',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [24.88] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/dDfXQH6Kg2JNASI0dqNALukjhk1.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1989-06-10'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tales from the Crypt'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.978] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [757] }),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['525734f3760ee3776a397211'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
              ),
              episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Director'] })),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTaggedImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          person_id: Schema.Number.check(Schema.isInt32()),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.6666666666666666] }),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/1wY4psJ5NVEhCuOYROwLH2XExM2.jpg'],
                }),
              ),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1500] }),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5b235d740e0a265b5d0031d9'] }),
              ),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.456] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [7] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1000] }),
              image_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['poster'] }),
              ),
              media: Schema.Struct({
                adult: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ jsonSchemaExamples: [false] }),
                backdrop_path: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['/bdD39MpSVhKjxarTxLSfX6baoMP.jpg'],
                  }),
                ),
                id: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [857] }),
                title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Saving Private Ryan'] }),
                ),
                original_language: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                ),
                original_title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Saving Private Ryan'] }),
                ),
                overview: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'As U.S. troops storm the beaches of Normandy, three brothers lie dead on the battlefield, with a fourth trapped behind enemy lines. Ranger captain John Miller and seven men are tasked with penetrating German-held territory and bringing the boy home.',
                    ],
                  }),
                ),
                poster_path: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg'],
                  }),
                ),
                media_type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
                ),
                genre_ids: Schema.Array(
                  Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [18] }),
                ),
                popularity: Schema.Number.pipe(
                  Schema.withDecodingDefault(Effect.succeed(0)),
                ).annotate({ jsonSchemaExamples: [70.45] }),
                release_date: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['1998-07-24'] }),
                ),
                video: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ jsonSchemaExamples: [false] }),
                vote_average: Schema.Number.pipe(
                  Schema.withDecodingDefault(Effect.succeed(0)),
                ).annotate({ jsonSchemaExamples: [8.208] }),
                vote_count: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [14134] }),
              }),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [13] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ person_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [31] }),
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    biography: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
                        ],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Tom Hanks'] }),
                    ),
                  }),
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
  get3ReviewReviewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ review_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['640b2aeecaaca20079decdcc'] }),
          ),
          author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Ricardo Oliveira'] }),
          ),
          author_details: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Ricardo Oliveira'] }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['RSOliveira'] }),
            ),
            avatar_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/23Cl7rhsknc7IIAcZZAGKzovjTu.jpg'] }),
            ),
            rating: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [9] }),
          }),
          content: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '"The Last of Us" is a post-apocalyptic TV series based on the popular video game of the same name. The story follows the journey of Joel, a smuggler, and Ellie, a teenage girl who may be the key to finding a cure for a deadly fungal infection that has ravaged the world.\r\n\r\nThe series features outstanding performances from Pedro Pascal as Joel, Bella Ramsey as Ellie, and Anna Torv as Tess. The chemistry between the main characters is excellent, and the casting is spot-on.\r\n\r\nThe show\'s writing is superb, and it captures the essence of the video game while adding a fresh perspective. The narrative is engaging, and the pacing is just right, with each episode leaving you on the edge of your seat, eager to see what happens next.\r\n\r\nThe show\'s production value is top-notch, with stunning visuals and cinematography that capture the bleak and haunting atmosphere of a post-apocalyptic world. The use of practical effects and makeup is impressive and adds to the overall immersion of the story.\r\n\r\nOverall, "The Last of Us" is an outstanding TV series that does justice to the source material. It\'s a must-watch for fans of the video game and anyone who enjoys gripping and emotional storytelling. I would rate it a 9 out of 10.\r\n\r\n \r\n\r\nWritten and Reviewed by RSOliveira',
              ],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-03-10T13:04:46.674Z'] }),
          ),
          iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          media_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [100088] }),
          media_title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['The Last of Us'] }),
          ),
          media_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tv'] })),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-03-10T13:04:46.734Z'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://www.themoviedb.org/review/640b2aeecaaca20079decdcc'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/zuW6fOiusv4X9nnW3paHGfXcSll.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [86311] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Avengers Collection'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['The Avengers Collection'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'A superhero film series produced by Marvel Studios based on the Marvel Comics superhero team of the same name, and part of the Marvel Cinematic Universe (MCU).  The series features an ensemble cast from the Marvel Cinematic Universe series films, as they join forces for the peacekeeping organization S.H.I.E.L.D. led by Nick Fury.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/yFSIUVTCvgYrpalUktulvk3Gi5Y.jpg'],
                }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCompany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3268] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HBO'] })),
              origin_country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [22] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [262419] }),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lost'] })),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [5] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [84] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          primary_release_year: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          region: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [550] }),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Fight Club'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground "fight clubs" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [73.433] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'],
                }),
              ),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1999-10-15'] }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Fight Club'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.433] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [26279] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [39] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMulti: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/aDYSnJAK0BTVeE8osOy22Kz3SXY.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [11] }),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Star Wars'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [12] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [78.047] }),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1977-05-25'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.208] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [18528] }),
              name: Schema.optionalKey(Schema.String),
              original_name: Schema.optionalKey(Schema.String),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [201] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchPerson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [31] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tom Hanks'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tom Hanks'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [84.631] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg'],
                }),
              ),
              known_for: Schema.Array(
                Schema.Struct({
                  adult: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  backdrop_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'],
                    }),
                  ),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
                  ),
                  original_language: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                  ),
                  original_title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Forrest Gump'] }),
                  ),
                  overview: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                      ],
                    }),
                  ),
                  poster_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'],
                    }),
                  ),
                  media_type: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
                  ),
                  genre_ids: Schema.Array(
                    Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                      .annotate({ jsonSchemaExamples: [35] }),
                  ),
                  popularity: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [67.209] }),
                  release_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['1994-06-23'] }),
                  ),
                  video: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  vote_average: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [8.481] }),
                  vote_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [24525] }),
                }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          first_air_date_year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          include_adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1396] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [298.884] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2008-01-20'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.879] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [11536] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingAllTimeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_window: Schema.Literals(['day', 'week']).pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [934433] }),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [27] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [609.941] }),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-03-08'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.374] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [684] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1000] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [20000] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingMovieTimeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_window: Schema.Literals(['day', 'week']).pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/44immBwzhDVyjn87b3x3l9mlhAD.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [934433] }),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Scream VI'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [27] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [609.941] }),
              release_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-03-08'] }),
              ),
              video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.374] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [684] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1000] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [20000] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingPersonTimeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_window: Schema.Literals(['day', 'week']).pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [224513] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Ana de Armas'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Ana de Armas'] }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['person'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [349.766] }),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/3vxvsmYLTf4jnr163SUlBIw51ee.jpg'],
                }),
              ),
              known_for: Schema.Array(
                Schema.Struct({
                  adult: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  backdrop_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilRyazdMJwN05exqhwK4tMKBYZs.jpg'],
                    }),
                  ),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [335984] }),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Blade Runner 2049'] }),
                  ),
                  original_language: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                  ),
                  original_title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Blade Runner 2049'] }),
                  ),
                  overview: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                      ],
                    }),
                  ),
                  poster_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'],
                    }),
                  ),
                  media_type: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['movie'] }),
                  ),
                  genre_ids: Schema.Array(
                    Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                      .annotate({ jsonSchemaExamples: [878] }),
                  ),
                  popularity: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [79.571] }),
                  release_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2017-10-04'] }),
                  ),
                  video: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  vote_average: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [7.531] }),
                  vote_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11771] }),
                }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1000] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [20000] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingTvTimeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_window: Schema.Literals(['day', 'week']).pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/8P15FsYcTwQZ4G5rRMd1TKD14Aq.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [103768] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sweet Tooth'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sweet Tooth'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "On a perilous adventure across a post-apocalyptic world, a lovable boy who's half-human and half-deer searches for a new beginning with a gruff protector.",
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/dBxxtfhC4vYrxB2fLsSxOTY2dQc.jpg'],
                }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tv'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [137.498] }),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2021-06-04'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.928] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1094] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1000] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [20000] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvAiringToday: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-01-23'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9648] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [202250] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PH'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tl'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2797.914] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'],
                }),
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [14] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [265] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvOnTheAir: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-01-23'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9648] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [202250] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PH'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tl'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2797.914] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'],
                }),
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [58] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1151] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvPopular: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/mAJ84W6I8I272Da87qplS2Dp9ST.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-01-23'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9648] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [202250] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PH'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tl'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dirty Linen'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [2797.914] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg'],
                }),
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [13] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [7416] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [148302] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvTopRated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/99vBORZixICa32Pwdwj0lWcr8K.jpg'] }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2021-09-03'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10764] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [130392] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ["The D'Amelio Show"] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ["The D'Amelio Show"] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'From relative obscurity and a seemingly normal life, to overnight success and thrust into the Hollywood limelight overnight, the D’Amelios are faced with new challenges and opportunities they could not have imagined.',
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [12.459] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/phv2Jc4H8cvRzvTKb9X1uKMboTu.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.9] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3190] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [142] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2833] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          append_to_response: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          backdrop_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/6LWy0jvMpmjoS9fojNgHIKoWL05.jpg'] }),
          ),
          created_by: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9813] }),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8c219c2956ff604858a'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['David Benioff'] }),
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/xvNN5huL0X8yJ7h3IZfGG4O2zBD.jpg'],
                }),
              ),
            }),
          ),
          episode_run_time: Schema.Array(
            Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [60] }),
          ),
          first_air_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
          ),
          genres: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [10765] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sci-Fi & Fantasy'] }),
              ),
            }),
          ),
          homepage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['http://www.hbo.com/game-of-thrones'] }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          in_production: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [false] }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          ),
          last_air_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-05-19'] }),
          ),
          last_episode_to_air: Schema.Struct({
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [1551830] }),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['The Iron Throne'] }),
            ),
            overview: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  "In the aftermath of the devastating attack on King's Landing, Daenerys must face the survivors.",
                ],
              }),
            ),
            vote_average: Schema.Number.pipe(
              Schema.withDecodingDefault(Effect.succeed(0)),
            ).annotate({ jsonSchemaExamples: [4.809] }),
            vote_count: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [241] }),
            air_date: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-05-19'] }),
            ),
            episode_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [6] }),
            production_code: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['806'] }),
            ),
            runtime: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [80] }),
            season_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [8] }),
            show_id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [1399] }),
            still_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/zBi2O5EJfgTS6Ae0HdAYLm9o2nf.jpg'] }),
            ),
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Game of Thrones'] }),
          ),
          next_episode_to_air: Schema.optionalKey(Schema.Unknown),
          networks: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [49] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HBO'] })),
              origin_country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
            }),
          ),
          number_of_episodes: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [73] }),
          number_of_seasons: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [8] }),
          origin_country: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          ),
          original_language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
          ),
          original_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Game of Thrones'] }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
              ],
            }),
          ),
          popularity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [346.098],
          }),
          poster_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg'] }),
          ),
          production_companies: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [76043] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/9RO2vbQ67otPrBLXCaC8UMp3Qat.png'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Revolution Sun Studios'] }),
              ),
              origin_country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
            }),
          ),
          production_countries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['GB'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['United Kingdom'] }),
                ),
              }),
            ),
          ),
          seasons: Schema.Array(
            Schema.Struct({
              air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2010-12-05'] }),
              ),
              episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [272] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3627] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Specials'] }),
              ),
              overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/kMTcwNRfFKCZ0O2OaBZS0nZ2AIe.jpg'],
                }),
              ),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          spoken_languages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
                ),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ended'] })),
          tagline: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Winter Is Coming'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Scripted'] })),
          vote_average: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [8.438],
          }),
          vote_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [21390] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAccountStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          guest_session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          rated: Schema.Struct({
            value: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [9] }),
          }),
          watchlist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            { jsonSchemaExamples: [false] },
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAggregateCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1223786] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Emilia Clarke'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Emilia Clarke'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [42.737] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/u59kTmNHXzaGZqokivxLPiBVIML.jpg'],
                }),
              ),
              roles: Schema.Array(
                Schema.Struct({
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['5256c8af19c2956ff60479f6'] }),
                  ),
                  character: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Daenerys Targaryen'] }),
                  ),
                  episode_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [78] }),
                }),
              ),
              total_episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [78] }),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [6] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [6411] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Art'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Deborah Riley'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Deborah Riley'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.4] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/cjhADpqdrnwB1PdDUKaBnWrIj2Q.jpg'],
                }),
              ),
              jobs: Schema.Array(
                Schema.Struct({
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['54eee9e5c3a3686d5800584e'] }),
                  ),
                  job: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Production Design'] }),
                  ),
                  episode_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [43] }),
                }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Art'] }),
              ),
              total_episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [43] }),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAlternativeTitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AL'] }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Froni i shpatave'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          end_date: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['images'] })),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['640435cf021cee0084710972'],
                        }),
                      ),
                      action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['updated'] }),
                      ),
                      time: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['2023-03-05 06:25:19 UTC'] }),
                      ),
                      iso_639_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                      ),
                      iso_3166_1: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Struct({
                          poster: Schema.optionalKey(
                            Schema.Struct({
                              file_path: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'],
                                }),
                              ),
                              iso_639_1: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      original_value: Schema.optionalKey(
                        Schema.Struct({
                          poster: Schema.optionalKey(
                            Schema.Struct({
                              file_path: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg'],
                                }),
                              ),
                              iso_639_1: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['fr'] }),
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
  get3TvSeriesIdContentRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                descriptors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['DE'] }),
                ),
                rating: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16'] })),
              }),
            ),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22970] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [30.6] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'],
                }),
              ),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tyrion Lannister'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8b219c2956ff6047cd8'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1406855] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Duncan Muggoch'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Duncan Muggoch'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.592] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/ukGjJ62Ejd4cFziald03G34Fsrp.jpg'],
                }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5ceab029c3a3682e93217a85'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Producer'] })),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdEpisodeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [102] }),
              group_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9] }),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5e9077d2e640d600151f32bd'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Aired Order'] }),
              ),
              network: Schema.Struct({
                id: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [49] }),
                logo_path: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'],
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HBO'] })),
                origin_country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
                ),
              }),
              type: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdExternalIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tt0944947'] }),
          ),
          freebase_mid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/m/0524b41'] }),
          ),
          freebase_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/en/game_of_thrones'] }),
          ),
          tvdb_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [121361] }),
          tvrage_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [24493] }),
          wikidata_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q23572'] }),
          ),
          facebook_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GameOfThrones'] }),
          ),
          instagram_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['gameofthrones'] }),
          ),
          twitter_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['GameOfThrones'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_image_language: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backdrops: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.778] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [800] }),
              iso_639_1: Schema.optionalKey(Schema.Unknown),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.622] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [20] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1422] }),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          logos: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.203] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [79] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['he'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/c1KLulrIhUqY5fT42nmC5aERGCp.png'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.312] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [411] }),
            }),
          ),
          posters: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.667] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [900] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pt'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.258] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [6] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [600] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          results: Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['based on novel or book'] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [818] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvLatest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [false],
          }),
          backdrop_path: Schema.optionalKey(Schema.Unknown),
          created_by: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          episode_run_time: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          first_air_date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          genres: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          homepage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [225491] }),
          in_production: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
          languages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          last_air_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-04-21'] }),
          ),
          last_episode_to_air: Schema.Struct({
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [4398801] }),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Episode 8'] })),
            overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            vote_average: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [0] }),
            vote_count: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [0] }),
            air_date: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2023-04-21'] }),
            ),
            episode_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [8] }),
            production_code: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [''] }),
            ),
            runtime: Schema.optionalKey(Schema.Unknown),
            season_number: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [1] }),
            show_id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [225491] }),
            still_path: Schema.optionalKey(Schema.Unknown),
          }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['妖怪传'] })),
          next_episode_to_air: Schema.optionalKey(Schema.Unknown),
          networks: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          number_of_episodes: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          number_of_seasons: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          origin_country: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['CN'] })),
          ),
          original_language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['zh'] }),
          ),
          original_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['妖怪传'] }),
          ),
          overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          popularity: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          poster_path: Schema.optionalKey(Schema.Unknown),
          production_companies: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          production_countries: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          seasons: Schema.Array(
            Schema.Struct({
              air_date: Schema.optionalKey(Schema.Unknown),
              episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [338956] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Season 1'] }),
              ),
              overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              poster_path: Schema.optionalKey(Schema.Unknown),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
            }),
          ),
          spoken_languages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Returning Series'] }),
          ),
          tagline: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Scripted'] })),
          vote_average: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          vote_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              favorite_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [8257231] }),
              item_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [182] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Done'] })),
              poster_path: Schema.optionalKey(Schema.Unknown),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [96] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1906] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg'],
                }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1396] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Breaking Bad'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
                  ],
                }),
              ),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'] }),
              ),
              media_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['tv'] }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [292.904] }),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2008-01-20'] }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.878] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [11544] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [2] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [40] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lmao7'] })),
              author_details: Schema.Struct({
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lmao7'] })),
                username: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['lmao7'] }),
                ),
                avatar_path: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['/ekmYOUU4tfx9zGGadjRdE7UPce.jpg'],
                  }),
                ),
                rating: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9] }),
              }),
              content: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "I started watching when it came out as I heard that fans of LOTR also liked this. I stopped watching after Season 1 as I was devastated lol kinda. Only 2015 I decided to continue watching and got addicted like it seemed complicated at first, too many stories and characters. I even used a guide from internet like family tree per house while watching or GOT wiki so I can have more background on the characters. For a TV series, this show can really take you to a different world and never knowing what will happen. It is very daring that any time anybody can just die (I learned not to be attached and have accepted that they will all die so I won't be devastated hehe). I have never read the books but the show is entertaining and you will really root for your faves and really hate on those you hate. \r\n\r\nFantasy, action, drama, comedy, love...and lots of surprises!",
                  ],
                }),
              ),
              created_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2017-02-20T05:47:28.872Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['58aa82f09251416f92006a3a'] }),
              ),
              updated_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2021-06-23T15:57:54.649Z'] }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/review/58aa82f09251416f92006a3a',
                  ],
                }),
              ),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [11] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdScreenedTheatrically: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1159054] }),
              episode_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [10] }),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [5] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.String,
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          results: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              backdrop_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/zcFSvWa34nDn2NcqOPuthyOIBWT.jpg'],
                }),
              ),
              genre_ids: Schema.Array(
                Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [18] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [197063] }),
              origin_country: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['KR'] })),
              ),
              original_language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['ko'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['종이달'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "A thriller drama about Yoo I-hwa, a stay-at-home mom living her comfortable and contented life without desires, but to her husband's indifference. While working as a bank contract employee, she unexpectedly touches money from VIP clients and gradually falls into an irreversible collapse.",
                  ],
                }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [12.299] }),
              poster_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/xXWynVdMGyJXBUDvIN27AXM3iJJ.jpg'],
                }),
              ),
              first_air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-04-10'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Pale Moon'] }),
              ),
              vote_average: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [7] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
            }),
          ),
          total_pages: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [82] }),
          total_results: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1639] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['SA'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ar'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['العربية'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Arabic'] }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['صراع العروش'] }),
                    ),
                    overview: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'تتقاتل سبع عائلات نبيلة من أجل السيطرة على أرض - ويستيروس - الأسطورية. الاحتكاك بين العوائل يؤدي إلى حرب واسعة النطاق.  في حين يستيقظ الشر القديم في أقصى الشمال. وفي خضم الحرب، نظام عسكري مهمَل - حرس الليل - هم كل ما يقف بين عالم الإنسان والأهوال الجليدية.',
                        ],
                      }),
                    ),
                    homepage: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                    ),
                    tagline: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['الشتاء قادم'] }),
                    ),
                  }),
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
  get3TvSeriesIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_video_language: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          results: Schema.Array(
            Schema.Struct({
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Inside Game of Thrones: A Story in Camera Work – BTS (HBO)',
                  ],
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['y2ZJ3lTaREY'] }),
              ),
              site: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['YouTube'] })),
              size: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1080] }),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Behind the Scenes'] }),
              ),
              official: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ jsonSchemaExamples: [true] }),
              published_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2019-03-25T14:00:06.000Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5c999b48c3a36863b73b9d42'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdWatchProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ series_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1399] }),
          results: Schema.Struct({
            AE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            AR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            AT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/y0kyIFElN5sJAsmW8Txj69wzrD2.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [321] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky X'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [23] }),
                }),
              ),
            }),
            AU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/d3ixI1no0EpTj2i7u0Sd2DBXVlG.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [385] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['BINGE'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            BA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            BB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            BE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/pq8p1umEnJjdFAP1nFvNArTR61X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [311] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Be TV Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            BG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [15] }),
                }),
              ),
            }),
            BO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            BR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            BS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            CA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/gJ3yVMWouaVj6iHd59TISJ1TlM5.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [230] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Crave'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            CH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/sHP8XLo4Ac4WMbziRyAdRQdb76q.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [210] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            CI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            CL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            CO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            CR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            CZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [22] }),
                }),
              ),
            }),
            DE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/MiVcYLkztM6qqLeVSYWHFCUcXx.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['WOW'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            DK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            DO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            DZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            EC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/cDzkhgvozSr4GW2aRdV22uDuFpw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [339] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Movistar Play'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            EG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            ES: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            FI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            FR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/loOaayvNiLnD0zKl70TO2L5vlAL.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1870] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Pass Warner Amazon Channel'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [95] }),
                }),
              ),
            }),
            GB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            GF: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GF',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            GH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            GQ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            GT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            HK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [40] }),
                }),
              ),
            }),
            HN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            HR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [34] }),
                }),
              ),
            }),
            HU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [22] }),
                }),
              ),
            }),
            ID: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [14] }),
                }),
              ),
            }),
            IE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/2pCbao1J9s0DMak2KKnEzmzHni8.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [130] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            IL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
            }),
            IQ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            IT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/cksgBjTHV3rzAVaO2zUyS1mH4Ke.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [40] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Chili'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            JM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            JP: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/npg1OiBidQSndMsBZwgEPOYU6Jq.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [84] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['U-NEXT'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            KE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            KR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/2ioan5BX5L9tz4fIGU93blTeFhv.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [356] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['wavve'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            LB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
            }),
            LT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xTVM8uXT9QocigQ07LE7Irc65W2.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [553] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Telia Play'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [15] }),
                }),
              ),
            }),
            LY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            MD: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [26] }),
                }),
              ),
            }),
            MK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
            }),
            MU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            MX: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            MY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [14] }),
                }),
              ),
            }),
            MZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            NE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            NG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            NL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [47] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            NO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            NZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/od4YNSSLgOP3p8EtQTnEYfrPa77.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [273] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Neon TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            PA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            PE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            PH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            PL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/l5Wxbsgral716BOtZsGyPVNn8GC.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [250] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Horizon'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bZNXgd8fwVTD68aAGlElkpAtu7b.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [549] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['IPLA'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [17] }),
                }),
              ),
            }),
            PS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            PT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            PY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            RO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [17] }),
                }),
              ),
            }),
            RS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [32] }),
                }),
              ),
            }),
            RU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/w1T8s7FqakcfucR8cgOvbe6UeXN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [115] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Okko'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
              ads: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/3jJtMOIwtvcrCyeRMUvv4wsfhJk.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [577] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['TvIgle'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [22] }),
                }),
              ),
            }),
            SA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            SC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            SE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [68] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Microsoft Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            SG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
            }),
            SI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
            }),
            SK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [37] }),
                }),
              ),
            }),
            SN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            SV: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            TH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            TR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/z3XAGCCbDD3KTZFvc96Ytr3XR56.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [341] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['blutv'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
            }),
            TT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            TW: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [425] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [40] }),
                }),
              ),
            }),
            TZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            UG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            US: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                  ],
                }),
              ),
              free: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            UY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kV8XFGI5OLJKl72dI8DtnKplfFr.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [467] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['DIRECTV GO'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            VE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [384] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            ZA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            ZM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [13] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was deleted successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          append_to_response: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5256c89f19c2956ff6046d47'] }),
          ),
          air_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
          ),
          episodes: Schema.Array(
            Schema.Struct({
              air_date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
              ),
              episode_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              episode_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['standard'] }),
              ),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [63056] }),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Winter Is Coming'] }),
              ),
              overview: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                  ],
                }),
              ),
              production_code: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
              ),
              runtime: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [62] }),
              season_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              show_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1399] }),
              still_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.1] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [396] }),
              crew: Schema.Array(
                Schema.Struct({
                  department: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
                  ),
                  job: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Director'] }),
                  ),
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['5256c8a219c2956ff6046e77'] }),
                  ),
                  adult: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  gender: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [44797] }),
                  known_for_department: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Tim Van Patten'] }),
                  ),
                  original_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Tim Van Patten'] }),
                  ),
                  popularity: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [0.8004] }),
                  profile_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/vwcARZBg4PEzOwnPsXdjRWeUVrZ.jpg'],
                    }),
                  ),
                }),
              ),
              guest_stars: Schema.Array(
                Schema.Struct({
                  character: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Benjen Stark'] }),
                  ),
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['5256c8b919c2956ff604836a'] }),
                  ),
                  order: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [61] }),
                  adult: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({ jsonSchemaExamples: [false] }),
                  gender: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [119783] }),
                  known_for_department: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
                  ),
                  original_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
                  ),
                  popularity: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [0.8932] }),
                  profile_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'],
                    }),
                  ),
                }),
              ),
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Season 1'] })),
          networks: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [49] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/tuomPhY2UtuPTqqFnKMVHvSb724.png'],
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HBO'] })),
              origin_country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Trouble is brewing in the Seven Kingdoms of Westeros. For the driven inhabitants of this visionary world, control of Westeros' Iron Throne holds the lure of great power. But in a land where the seasons can last a lifetime, winter is coming...and beyond the Great Wall that protects them, an ancient evil has returned. In Season One, the story centers on three primary areas: the Stark and the Lannister families, whose designs on controlling the throne threaten a tenuous peace; the dragon princess Daenerys, heir to the former dynasty, who waits just over the Narrow Sea with her malevolent brother Viserys; and the Great Wall--a massive barrier of ice where a forgotten danger is stirring.",
              ],
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          poster_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'] }),
          ),
          season_number: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          vote_average: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [8.4],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAccountStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          guest_session_id: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [63056] }),
              episode_number: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              rated: Schema.Struct({
                value: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [9] }),
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAggregateCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22970] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [30.6] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'],
                }),
              ),
              roles: Schema.Array(
                Schema.Struct({
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['5256c8b219c2956ff6047cd8'] }),
                  ),
                  character: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Tyrion Lannister'] }),
                  ),
                  episode_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
              total_episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [10] }),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [9153] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Art'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Gemma Jackson'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Gemma Jackson'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.995] }),
              profile_path: Schema.optionalKey(Schema.Unknown),
              jobs: Schema.Array(
                Schema.Struct({
                  credit_id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['54eee8b8c3a3686d5e005430'] }),
                  ),
                  job: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Production Design'] }),
                  ),
                  episode_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Art'] }),
              ),
              total_episode_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [10] }),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeasonSeasonIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_date: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          start_date: Schema.optionalKey(Schema.String),
          season_id: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['episode'] })),
              items: Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['5717c8c69251414cfd00250f'] }),
                  ),
                  action: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['updated'] }),
                  ),
                  time: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2016-04-20 18:21:58 UTC'] }),
                  ),
                  value: Schema.Struct({
                    episode_id: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                      .annotate({ jsonSchemaExamples: [63056] }),
                    episode_number: Schema.Number.check(Schema.isInt())
                      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                      .annotate({ jsonSchemaExamples: [1] }),
                  }),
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
  get3TvSeriesIdSeasonSeasonNumberCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22970] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [30.6] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'],
                }),
              ),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tyrion Lannister'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8b219c2956ff6047cd8'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1223796] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Frank Doelger'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Frank Doelger'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.694] }),
              profile_path: Schema.optionalKey(Schema.Unknown),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8c419c2956ff604867c'] }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Production'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Producer'] })),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberExternalIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          freebase_mid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/m/0gmd1gd'] }),
          ),
          freebase_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/m/0gmd1gd'] }),
          ),
          tvdb_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [364731] }),
          tvrage_id: Schema.optionalKey(Schema.Unknown),
          wikidata_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q1658029'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_image_language: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          posters: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [0.667] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1500] }),
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.514] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [18] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1000] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['SA'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ar'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['العربية'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Arabic'] }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                    overview: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'سلسلة درامية مبنية على سلسلة روايات لـ جورج آر آر مارتن بعنوان "إيه سونغ أوف آيس أن فاير" والتي حققت مبيعات كبيرة وتتمحور حول الصراعات التي كانت تحدث في العصور الوسطى بين العائلات النبيلة للسيطرة على عرش وستيروس.',
                        ],
                      }),
                    ),
                  }),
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
  get3TvSeriesIdSeasonSeasonNumberVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_video_language: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          results: Schema.Array(
            Schema.Struct({
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'],
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['e0Y8KpQpW8c'] }),
              ),
              site: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['YouTube'] })),
              size: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1080] }),
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Recap'] })),
              official: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ jsonSchemaExamples: [true] }),
              published_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2015-05-19T16:31:23.000Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5ce71a920e0a265ac0cfe497'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberWatchProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          season_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          results: Schema.Struct({
            AD: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AD',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [24] }),
                }),
              ),
            }),
            AE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            AG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            AR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/nr5UBW4IGKgBwmhpTMOfcvnX2vX.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [467] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['DIRECTV GO'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [12] }),
                }),
              ),
            }),
            AT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
            }),
            AU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/fejdSG7TwNQ5E0p6u7A6LVs280R.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [134] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Foxtel Now'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            BA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            BB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [23] }),
                }),
              ),
            }),
            BE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [33] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kwftIxtjuCAROIcdd53UEjzSmca.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1857] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Telenet'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            BG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [21] }),
                }),
              ),
            }),
            BH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
            }),
            BO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            BR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            BS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [24] }),
                }),
              ),
            }),
            BZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            CA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ewOptMVIYcOadMGGJz8DJueH2bH.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [230] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Crave'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            CH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Google Play Movies'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ytApMa9fThUQUFTn696AeNBrB8f.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [210] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            CI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [19] }),
                }),
              ),
            }),
            CL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            CM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            CO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            CR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            CZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/489t5n9o1KhH7voGNQkrXT7vBKV.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1939] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Lepsi TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [26] }),
                }),
              ),
            }),
            DE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Go'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [8] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            DK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                }),
              ),
            }),
            DO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            EC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/tRNA2CRgA4XHvd7Mx9dH3sFtDVb.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [339] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MovistarTV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            EG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [20] }),
                }),
              ),
            }),
            ES: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/f6TRLB3H4jDpFEZ0z2KWSSvu1SB.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [149] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Movistar Plus+ Ficción Total '],
                    }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [32] }),
                }),
              ),
            }),
            FI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/eglAxQEXSO13p6gNf3HKymrIu7y.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [540] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Elisa Viihde'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [18] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [54] }),
                }),
              ),
            }),
            FR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [78] }),
                }),
              ),
            }),
            GB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Now TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [43] }),
                }),
              ),
            }),
            GG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GG',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [84] }),
                }),
              ),
            }),
            GQ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            GT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            GY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            HK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [38] }),
                }),
              ),
            }),
            HN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            HR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [33] }),
                }),
              ),
            }),
            HU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            ID: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                }),
              ),
            }),
            IE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Now TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [130] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Sky Store'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [9] }),
                }),
              ),
            }),
            IN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kVqjgpcwvDJOhCupjcLzwwtOp52.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2336] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['JioHotstar'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            IQ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            IT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [33] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Now TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            JM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [22] }),
                }),
              ),
            }),
            JO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            JP: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/a5T7vNaGvoeckYO6rQkHolvyYf4.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [84] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['U-NEXT'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [2] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
              rent: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            KE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            LB: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            LC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            MC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            MD: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [25] }),
                }),
              ),
            }),
            ME: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ME',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            MG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            MK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [26] }),
                }),
              ),
            }),
            ML: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ML',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            MU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            MX: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                }),
              ),
            }),
            MY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            MZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            NE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [19] }),
                }),
              ),
            }),
            NG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [21] }),
                }),
              ),
            }),
            NI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [13] }),
                }),
              ),
            }),
            NL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [34] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [48] }),
                }),
              ),
            }),
            NO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/3ZigBD8WTEPcEHAvMWiJGUsv5u4.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [578] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Strim'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            NZ: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [59] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/iscLKFDwQlr0BAgVDBcuRapLiwC.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [273] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Neon TV'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            OM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=OM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            PA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            PE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            PH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [32] }),
                }),
              ),
            }),
            PL: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jhMNVBV2UocEGepRkr9oFPD7Gpb.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [505] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Player'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            PT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [43] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [32] }),
                }),
              ),
            }),
            PY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
            }),
            QA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=QA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            RO: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [23] }),
                }),
              ),
            }),
            RS: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            RU: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/5z8dpQN27kybhn21EVLZcJPpMEo.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [115] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Okko'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            SA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [629] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OSN+'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [20] }),
                }),
              ),
            }),
            SC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            SE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
                  ],
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [39] }),
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [44] }),
                }),
              ),
            }),
            SG: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [31] }),
                }),
              ),
            }),
            SI: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [28] }),
                }),
              ),
            }),
            SK: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [37] }),
                }),
              ),
            }),
            SN: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            SV: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            TC: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TC',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                }),
              ),
            }),
            TD: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TD',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
            TH: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [30] }),
                }),
              ),
            }),
            TR: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [29] }),
                }),
              ),
            }),
            TT: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
            }),
            TW: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [38] }),
                }),
              ),
            }),
            US: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [11] }),
                }),
              ),
              buy: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/seGSXajazLMCKGB5hnRCidtjay1.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [10] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazon Video'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                }),
              ),
            }),
            UY: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                }),
              ),
            }),
            VE: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/jbe4gVSfRlbPTdESXhEKpornsfu.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1899] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['HBO Max'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [27] }),
                }),
              ),
            }),
            ZA: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [4] }),
                }),
              ),
            }),
            ZM: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [7] }),
                }),
              ),
            }),
            ZW: Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZW',
                  ],
                }),
              ),
              flatrate: Schema.Array(
                Schema.Struct({
                  logo_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg'],
                    }),
                  ),
                  provider_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [55] }),
                  provider_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ShowMax'] }),
                  ),
                  display_priority: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
          append_to_response: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          air_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2011-04-17'] }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Director'] })),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8a219c2956ff6046e77'] }),
              ),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [44797] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Timothy Van Patten'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Timothy Van Patten'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [7.775] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] }),
              ),
            }),
          ),
          episode_number: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          guest_stars: Schema.Array(
            Schema.Struct({
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Benjen Stark'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8b919c2956ff604836a'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [62] }),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [119783] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [6.758] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'],
                }),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Winter Is Coming'] }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
              ],
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [63056] }),
          production_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
          ),
          runtime: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [62] }),
          season_number: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          still_path: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'] }),
          ),
          vote_average: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            jsonSchemaExamples: [7.8],
          }),
          vote_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [286] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          session_id: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [550] }),
          favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            jsonSchemaExamples: [true],
          }),
          rated: Schema.Struct({
            value: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [9] }),
          }),
          watchlist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            { jsonSchemaExamples: [false] },
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeEpisodeIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ episode_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['production_code'] }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['54bd9ed7c3a3686c6b00da66'],
                        }),
                      ),
                      action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['added'] }),
                      ),
                      time: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['2015-01-20 00:18:31 UTC'] }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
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
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          episode_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cast: Schema.Array(
            Schema.Struct({
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [22970] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Peter Dinklage'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [30.6] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg'],
                }),
              ),
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Tyrion Lannister'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8b219c2956ff6047cd8'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [0] }),
            }),
          ),
          crew: Schema.Array(
            Schema.Struct({
              department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
              ),
              job: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Director'] })),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8a219c2956ff6046e77'] }),
              ),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [44797] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Directing'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Timothy Van Patten'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Timothy Van Patten'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.292] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/MzSOFrd99HRdr6pkSRSctk3kBR.jpg'] }),
              ),
            }),
          ),
          guest_stars: Schema.Array(
            Schema.Struct({
              character: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Benjen Stark'] }),
              ),
              credit_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5256c8b919c2956ff604836a'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [62] }),
              adult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
                { jsonSchemaExamples: [false] },
              ),
              gender: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [119783] }),
              known_for_department: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acting'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
              ),
              original_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Joseph Mawle'] }),
              ),
              popularity: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [8.559] }),
              profile_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg'],
                }),
              ),
            }),
          ),
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [63056] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [63056] }),
          imdb_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tt1480055'] }),
          ),
          freebase_mid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/m/0gmc6ph'] }),
          ),
          freebase_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/en/winter_is_coming'] }),
          ),
          tvdb_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3254641] }),
          tvrage_id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1065008299] }),
          wikidata_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q2614622'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_image_language: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [63056] }),
          stills: Schema.Array(
            Schema.Struct({
              aspect_ratio: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [1.778] }),
              height: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1080] }),
              iso_639_1: Schema.optionalKey(Schema.Unknown),
              file_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg'],
                }),
              ),
              vote_average: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ jsonSchemaExamples: [5.454] }),
              vote_count: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [3] }),
              width: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1920] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [63056] }),
          translations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['SA'] }),
                ),
                iso_639_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['ar'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['العربية'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Arabic'] }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                    overview: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'خلف باب واسع من الجليد في شمالي وستيروس هناك شيء يحدث. تتلقى عائلة ستارك التي من وينترفيل زيارة من العائلة المالكة، بينما يشكل أمير عائلة تارغارين المنفي تحالفاً جديداً للسيطرة على العرش من جديد.',
                        ],
                      }),
                    ),
                  }),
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
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          include_video_language: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [3624] }),
          results: Schema.Array(
            Schema.Struct({
              iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
              iso_3166_1: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Game Of Thrones - Season 1 Recap - Official HBO UK'],
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['e0Y8KpQpW8c'] }),
              ),
              site: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['YouTube'] })),
              size: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1080] }),
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Recap'] })),
              official: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ jsonSchemaExamples: [true] }),
              published_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2015-05-19T16:31:23.000Z'] }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5ce71a920e0a265ac0cfe497'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
          RAW_BODY: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          series_id: Schema.Number.check(Schema.isInt32()),
          guest_session_id: Schema.optionalKey(Schema.String),
          session_id: Schema.optionalKey(Schema.String),
          season_number: Schema.Number.check(Schema.isInt32()),
          episode_number: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_code: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [13] }),
          status_message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['The item/record was deleted successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeGroupTvEpisodeGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tv_episode_group_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["Comedians in Cars organized in Netflix's collections."],
            }),
          ),
          episode_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [83] }),
          group_count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [6] }),
          groups: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['5acf93efc3a368739a0000a9'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['First Cup'] }),
              ),
              order: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [1] }),
              episodes: Schema.Array(
                Schema.Struct({
                  air_date: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2015-06-17'] }),
                  ),
                  episode_number: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [3] }),
                  id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [1078262] }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Jim Carrey: We Love Breathing What You're Burning, Baby",
                      ],
                    }),
                  ),
                  overview: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Jerry’s full of testosterone as he steps into a ‘76 Lamborghini Countach with Jim Carrey, who’s between a three-week cleanse and a five-day silent retreat. After coffee, it’s off to Carrey’s studio to study a portrait of a gorilla with a machine gun. Wow.',
                      ],
                    }),
                  ),
                  production_code: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: [''] }),
                  ),
                  runtime: Schema.optionalKey(Schema.Unknown),
                  season_number: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [6] }),
                  show_id: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [59717] }),
                  still_path: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['/aOyE420zuFq9zWtEWjIccAiTrzU.jpg'],
                    }),
                  ),
                  vote_average: Schema.Number.pipe(
                    Schema.withDecodingDefault(Effect.succeed(0)),
                  ).annotate({ jsonSchemaExamples: [7.4] }),
                  vote_count: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [5] }),
                  order: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ jsonSchemaExamples: [0] }),
                }),
              ),
              locked: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({ jsonSchemaExamples: [true] }),
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5acf93e60e0a26346d0000ce'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Netflix Collections'] }),
          ),
          network: Schema.Struct({
            id: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
              .annotate({ jsonSchemaExamples: [213] }),
            logo_path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/wwemzKWzjKYJFfCeiB57q3r4Bcm.png'] }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Netflix'] })),
            origin_country: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [''] }),
            ),
          }),
          type: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [4] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                iso_3166_1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AD'] }),
                ),
                english_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Andorra'] }),
                ),
                native_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Andorra'] }),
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
  get3WatchProvidersMovie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          watch_region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              display_priorities: Schema.Struct({
                CA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                AE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                AR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                AT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                AU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10] }),
                BE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                BO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                BR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                BG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                CH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                CL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                CO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                CR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                CZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                DE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                DK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                EC: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                EE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                EG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                ES: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                FI: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10] }),
                FR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                GB: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                GR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                GT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                HK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                HN: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                HU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                ID: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                IE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                IN: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                IT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                JP: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                LT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                LV: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                MX: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                MY: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                NL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                NO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                NZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                PH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                PT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PY: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                RU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                SA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                SE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                SG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                SK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                TH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                TR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                TW: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                US: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                VE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                ZA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                SI: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [31] }),
                CV: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [13] }),
                GH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [17] }),
                MU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [15] }),
                MZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [16] }),
                UG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [16] }),
                IL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              }),
              display_priority: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                }),
              ),
              provider_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
              ),
              provider_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          watch_region: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              display_priorities: Schema.Struct({
                CA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                AE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                AR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                AT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                AU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10] }),
                BE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                BO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                BR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                BG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                CH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                CL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                CO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                CR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                CZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                DE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                DK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                EC: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                EE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                EG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                ES: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                FI: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [10] }),
                FR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                GB: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                GR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                GT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                HK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                HN: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                HU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                ID: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                IE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                IN: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                IT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                JP: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                LT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                LV: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                MX: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                MY: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                NL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                NO: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                NZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                PH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                PT: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                PY: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                RU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                SA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [1] }),
                SE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [8] }),
                SG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [5] }),
                SK: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [3] }),
                TH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                TR: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [6] }),
                TW: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [7] }),
                US: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                VE: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [4] }),
                ZA: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [2] }),
                SI: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [31] }),
                CV: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [13] }),
                GH: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [17] }),
                MU: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [15] }),
                MZ: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [16] }),
                UG: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [16] }),
                IL: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({ jsonSchemaExamples: [28] }),
              }),
              display_priority: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
              logo_path: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/peURlLlr8jggOwK53fJ5wdQl05y.jpg'],
                }),
              ),
              provider_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Apple TV'] }),
              ),
              provider_id: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ jsonSchemaExamples: [2] }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
