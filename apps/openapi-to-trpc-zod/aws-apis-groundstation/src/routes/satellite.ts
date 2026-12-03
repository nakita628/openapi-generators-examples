import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

const t = initTRPC.create()

export const satelliteRouter = t.router({
  getSatelliteSatelliteId: t.procedure
    .input(
      z.object({
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetSatelliteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSatellite: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(0).max(100).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
      }),
    )
    .output(ListSatellitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
