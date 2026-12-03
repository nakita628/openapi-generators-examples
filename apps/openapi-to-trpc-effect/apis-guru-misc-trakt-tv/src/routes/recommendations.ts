import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsMoviesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecommendationsShows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsShowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
