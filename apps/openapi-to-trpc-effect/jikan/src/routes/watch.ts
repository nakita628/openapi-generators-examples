import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WatchEpisodesSchema, WatchPromosSchema } from '../components'

const t = initTRPC.create()

export const watchRouter = t.router({
  getWatchEpisodes: t.procedure.output(Schema.toStandardSchemaV1(WatchEpisodesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWatchEpisodesPopular: t.procedure
    .output(Schema.toStandardSchemaV1(WatchEpisodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchPromos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchPromosSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchPromosPopular: t.procedure
    .output(Schema.toStandardSchemaV1(WatchPromosSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
