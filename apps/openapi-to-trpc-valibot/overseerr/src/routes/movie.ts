import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MovieDetailsSchema, MovieResultSchema } from '../components'

const t = initTRPC.create()

export const movieRouter = t.router({
  getMovieMovieId: t.procedure
    .input(
      v.object({
        movieId: v.pipe(v.number(), v.metadata({ examples: [337401] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(MovieDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRecommendations: t.procedure
    .input(
      v.object({
        movieId: v.pipe(v.number(), v.metadata({ examples: [337401] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdSimilar: t.procedure
    .input(
      v.object({
        movieId: v.pipe(v.number(), v.metadata({ examples: [337401] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(MovieResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatings: t.procedure
    .input(v.object({ movieId: v.pipe(v.number(), v.metadata({ examples: [337401] })) }))
    .output(
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
          year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
          ),
          criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
          criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
          audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
          audienceRating: v.picklist(['Spilled', 'Upright']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatingscombined: t.procedure
    .input(v.object({ movieId: v.pipe(v.number(), v.metadata({ examples: [337401] })) }))
    .output(
      v.partial(
        v.object({
          rt: v.partial(
            v.object({
              title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
              year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
              url: v.pipe(
                v.string(),
                v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
              ),
              criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
              criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
              audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
              audienceRating: v.picklist(['Spilled', 'Upright']),
            }),
          ),
          imdb: v.partial(
            v.object({
              title: v.pipe(v.string(), v.metadata({ examples: ['I am Legend'] })),
              url: v.pipe(
                v.string(),
                v.metadata({ examples: ['https://www.imdb.com/title/tt0480249'] }),
              ),
              criticsScore: v.pipe(v.number(), v.metadata({ examples: [6.5] })),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
