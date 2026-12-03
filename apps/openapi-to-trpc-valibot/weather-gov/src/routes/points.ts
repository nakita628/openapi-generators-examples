import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PointGeoJsonSchema } from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  getPointsLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.minValue(-90), v.maxValue(90), v.multipleOf(0.0001)),
        longitude: v.pipe(v.number(), v.minValue(-180), v.maxValue(180), v.multipleOf(0.0001)),
      }),
    )
    .output(PointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeRadio: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.minValue(-90), v.maxValue(90), v.multipleOf(0.0001)),
        longitude: v.pipe(v.number(), v.minValue(-180), v.maxValue(180), v.multipleOf(0.0001)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeStations: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.minValue(-90), v.maxValue(90), v.multipleOf(0.0001)),
        longitude: v.pipe(v.number(), v.minValue(-180), v.maxValue(180), v.multipleOf(0.0001)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
