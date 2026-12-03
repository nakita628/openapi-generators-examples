import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PointGeoJsonSchema } from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  getPointsLatitudeLongitude: t.procedure
    .input(
      z.object({
        latitude: z.number().min(-90).max(90).multipleOf(0.0001),
        longitude: z.number().min(-180).max(180).multipleOf(0.0001),
      }),
    )
    .output(PointGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeRadio: t.procedure
    .input(
      z.object({
        latitude: z.number().min(-90).max(90).multipleOf(0.0001),
        longitude: z.number().min(-180).max(180).multipleOf(0.0001),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeStations: t.procedure
    .input(
      z.object({
        latitude: z.number().min(-90).max(90).multipleOf(0.0001),
        longitude: z.number().min(-180).max(180).multipleOf(0.0001),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
