import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IsochroneResponseSchema, VehicleProfileIdSchema } from '../components'

const t = initTRPC.create()

export const isochroneRouter = t.router({
  getIsochrone: t.procedure
    .input(
      z.object({
        point: z.string(),
        time_limit: z.int32().default(600).exactOptional(),
        distance_limit: z.int32().exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        buckets: z.int32().default(1).exactOptional(),
        reverse_flow: z.boolean().default(false).exactOptional(),
        weighting: z.enum(['fastest', 'shortest']).default('fastest').exactOptional(),
      }),
    )
    .output(IsochroneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
