import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

const t = initTRPC.create()

export const reisezentrenRouter = t.router({
  getReisezentren: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(TravelCenterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLon: t.procedure
    .input(z.object({ lat: z.float32(), lon: z.float32() }))
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLonDist: t.procedure
    .input(z.object({ lat: z.float32(), lon: z.float32(), dist: z.float32() }))
    .output(TravelCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
