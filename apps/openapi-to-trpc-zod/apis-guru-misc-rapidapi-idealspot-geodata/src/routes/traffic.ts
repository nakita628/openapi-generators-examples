import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchRoadSegmentsSchema, VehicleTrafficCountsforRoadSegmentSchema } from '../components'

const t = initTRPC.create()

export const trafficRouter = t.router({
  getTrafficCountsSegmentId: t.procedure
    .input(z.object({ segment_id: z.int32() }))
    .output(VehicleTrafficCountsforRoadSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficRoadsNearestLatitudeLongitude: t.procedure
    .input(z.object({ n: z.int32(), latitude: z.number(), longitude: z.number() }))
    .output(SearchRoadSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
