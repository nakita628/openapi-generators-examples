import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NearbyResponseSchema } from '../components'

const t = initTRPC.create()

export const nearbyRouter = t.router({
  getNearby: t.procedure
    .input(
      v.object({
        street_address: v.optional(v.string()),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        zip: v.optional(v.pipe(v.string(), v.description('##### or #####-####'))),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lng: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        drive_time: v.optional(
          v.union([
            v.literal(10),
            v.literal(20),
            v.literal(30),
            v.literal(40),
            v.literal(50),
            v.literal(60),
            v.literal(70),
            v.literal(80),
            v.literal(90),
          ]),
          90,
        ),
        'services[]': v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(NearbyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
