import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IsochroneResponseSchema, VehicleProfileIdSchema } from '../components'

const t = initTRPC.create()

export const isochroneRouter = t.router({
  getIsochrone: t.procedure
    .input(
      v.object({
        point: v.string(),
        time_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          600,
        ),
        distance_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        vehicle: v.optional(VehicleProfileIdSchema),
        buckets: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        reverse_flow: v.optional(v.boolean(), false),
        weighting: v.optional(v.picklist(['fastest', 'shortest']), 'fastest'),
      }),
    )
    .output(IsochroneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
