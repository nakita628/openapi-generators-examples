import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

const t = initTRPC.create()

export const BikePointRouter = t.router({
  getBikePoint: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPlaceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBikePointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
