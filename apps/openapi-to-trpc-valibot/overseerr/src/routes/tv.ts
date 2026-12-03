import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SeasonSchema, TvDetailsSchema, TvResultSchema } from '../components'

const t = initTRPC.create()

export const tvRouter = t.router({
  getTvTvId: t.procedure
    .input(
      v.object({
        tvId: v.pipe(v.number(), v.metadata({ examples: [76479] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(TvDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSeasonSeasonId: t.procedure
    .input(
      v.object({
        tvId: v.pipe(v.number(), v.metadata({ examples: [76479] })),
        seasonId: v.pipe(v.number(), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRecommendations: t.procedure
    .input(
      v.object({
        tvId: v.pipe(v.number(), v.metadata({ examples: [76479] })),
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
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSimilar: t.procedure
    .input(
      v.object({
        tvId: v.pipe(v.number(), v.metadata({ examples: [76479] })),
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
          results: v.array(TvResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRatings: t.procedure
    .input(v.object({ tvId: v.pipe(v.number(), v.metadata({ examples: [76479] })) }))
    .output(
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.metadata({ examples: ['The Boys'] })),
          year: v.pipe(v.number(), v.metadata({ examples: [2019] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
          ),
          criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
          criticsRating: v.picklist(['Rotten', 'Fresh']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
