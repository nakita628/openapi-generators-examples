import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchRoadSegmentsSchema, VehicleTrafficCountsforRoadSegmentSchema } from '../components'

const t = initTRPC.create()

export const trafficRouter = t.router({
  getTrafficCountsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ segment_id: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VehicleTrafficCountsforRoadSegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficRoadsNearestLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          n: Schema.Number.check(Schema.isInt32()),
          latitude: Schema.Number,
          longitude: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchRoadSegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
