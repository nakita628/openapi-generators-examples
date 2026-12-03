import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProtectionResultSchema } from '../components'

const t = initTRPC.create()

export const protectionRouter = t.router({
  getProtection: t.procedure
    .input(
      z.object({
        lat: z.number().meta({ description: 'latitude, from -90.00 to 90.00', examples: [78.67] }),
        lng: z
          .number()
          .meta({ description: 'longitude, from -180.00 to 180.00', examples: [115.67] }),
        from: z
          .number()
          .meta({
            description: 'UV Index from value for protection datetime lookup. From 0 to 40.',
            examples: [2.5],
          }),
        to: z
          .number()
          .meta({
            description: 'UV Index to value for protection datetime lookup. From 0 to 40.',
            examples: [3.6],
          }),
        alt: z
          .number()
          .meta({
            description:
              'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
            examples: [1050],
          })
          .exactOptional(),
        ozone: z
          .number()
          .meta({
            description:
              'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
            examples: [304.5],
          })
          .exactOptional(),
      }),
    )
    .output(ProtectionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
