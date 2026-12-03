import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SeasonSchema, TvDetailsSchema, TvResultSchema } from '../components'

const t = initTRPC.create()

export const tvRouter = t.router({
  getTvTvId: t.procedure
    .input(
      z.object({
        tvId: z.number().meta({ examples: [76479] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(TvDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSeasonSeasonId: t.procedure
    .input(
      z.object({
        tvId: z.number().meta({ examples: [76479] }),
        seasonId: z.number().meta({ examples: [1] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRecommendations: t.procedure
    .input(
      z.object({
        tvId: z.number().meta({ examples: [76479] }),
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
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSimilar: t.procedure
    .input(
      z.object({
        tvId: z.number().meta({ examples: [76479] }),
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
        results: z.array(TvResultSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRatings: t.procedure
    .input(z.object({ tvId: z.number().meta({ examples: [76479] }) }))
    .output(
      z.object({
        title: z
          .string()
          .meta({ examples: ['The Boys'] })
          .exactOptional(),
        year: z
          .number()
          .meta({ examples: [2019] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
          .exactOptional(),
        criticsScore: z
          .number()
          .meta({ examples: [85] })
          .exactOptional(),
        criticsRating: z.enum(['Rotten', 'Fresh']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
