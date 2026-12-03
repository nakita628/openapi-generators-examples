import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

const t = initTRPC.create()

export const satelliteRouter = t.router({
  getSatelliteSatelliteId: t.procedure
    .input(
      v.object({
        satelliteId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetSatelliteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSatellite: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        }),
      ),
    )
    .output(ListSatellitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
