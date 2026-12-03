import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NearbyResponseSchema } from '../components'

const t = initTRPC.create()

export const nearbyRouter = t.router({
  getNearby: t.procedure
    .input(
      z.object({
        street_address: z.string().exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        zip: z.string().meta({ description: '##### or #####-####' }).exactOptional(),
        lat: z.float32().exactOptional(),
        lng: z.float32().exactOptional(),
        drive_time: z
          .union([
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
            z.literal(60),
            z.literal(70),
            z.literal(80),
            z.literal(90),
          ])
          .default(90)
          .exactOptional(),
        'services[]': z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
      }),
    )
    .output(NearbyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
