import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

const t = initTRPC.create()

export const watchprovidersRouter = t.router({
  getWatchprovidersRegions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchProviderRegionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersMovies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersTv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchRegion: Schema.String.annotate({ jsonSchemaExamples: ['US'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchProviderDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
