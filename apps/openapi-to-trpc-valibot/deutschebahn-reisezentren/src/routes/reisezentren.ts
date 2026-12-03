import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

const t = initTRPC.create()

export const reisezentrenRouter = t.router({
  getReisezentren: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(TravelCenterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLon: t.procedure
    .input(
      v.object({
        lat: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    )
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLonDist: t.procedure
    .input(
      v.object({
        lat: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        dist: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    )
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
