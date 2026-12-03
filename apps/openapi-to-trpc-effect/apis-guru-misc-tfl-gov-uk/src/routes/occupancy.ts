import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

const t = initTRPC.create()

export const OccupancyRouter = t.router({
  getOccupancyBikePointsIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarPark: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyCarParkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnector: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupancyChargeConnectorIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
