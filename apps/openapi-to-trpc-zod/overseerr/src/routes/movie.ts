import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MovieDetailsSchema, MovieResultSchema } from '../components'

const t = initTRPC.create()

export const movieRouter = t.router({
  getMovieMovieId: t.procedure
    .input(
      z.object({
        movieId: z.number().meta({ examples: [337401] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(MovieDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRecommendations: t.procedure
    .input(
      z.object({
        movieId: z.number().meta({ examples: [337401] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdSimilar: t.procedure
    .input(
      z.object({
        movieId: z.number().meta({ examples: [337401] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(MovieResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatings: t.procedure
    .input(z.object({ movieId: z.number().meta({ examples: [337401] }) }))
    .output(
      z.object({
        title: z
          .string()
          .meta({ examples: ['Mulan'] })
          .exactOptional(),
        year: z
          .number()
          .meta({ examples: [2020] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [85] })
          .exactOptional(),
        criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
        audienceScore: z
          .number()
          .meta({ examples: [65] })
          .exactOptional(),
        audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatingscombined: t.procedure
    .input(z.object({ movieId: z.number().meta({ examples: [337401] }) }))
    .output(
      z.object({
        rt: z
          .object({
            title: z
              .string()
              .meta({ examples: ['Mulan'] })
              .exactOptional(),
            year: z
              .number()
              .meta({ examples: [2020] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
              .exactOptional(),
            criticsScore: z
              .number()
              .meta({ examples: [85] })
              .exactOptional(),
            criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
            audienceScore: z
              .number()
              .meta({ examples: [65] })
              .exactOptional(),
            audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
          })
          .exactOptional(),
        imdb: z
          .object({
            title: z
              .string()
              .meta({ examples: ['I am Legend'] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://www.imdb.com/title/tt0480249'] })
              .exactOptional(),
            criticsScore: z
              .number()
              .meta({ examples: [6.5] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
