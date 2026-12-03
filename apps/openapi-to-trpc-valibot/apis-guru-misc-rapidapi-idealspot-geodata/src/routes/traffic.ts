import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchRoadSegmentsSchema, VehicleTrafficCountsforRoadSegmentSchema } from '../components'

const t = initTRPC.create()

export const trafficRouter = t.router({
  getTrafficCountsSegmentId: t.procedure
    .input(
      v.object({
        segment_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(VehicleTrafficCountsforRoadSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficRoadsNearestLatitudeLongitude: t.procedure
    .input(
      v.object({
        n: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        latitude: v.number(),
        longitude: v.number(),
      }),
    )
    .output(SearchRoadSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
