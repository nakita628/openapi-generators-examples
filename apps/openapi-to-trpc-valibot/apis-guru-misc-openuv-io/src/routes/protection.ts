import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProtectionResultSchema } from '../components'

const t = initTRPC.create()

export const protectionRouter = t.router({
  getProtection: t.procedure
    .input(
      v.object({
        lat: v.pipe(
          v.number(),
          v.description('latitude, from -90.00 to 90.00'),
          v.metadata({ examples: [78.67] }),
        ),
        lng: v.pipe(
          v.number(),
          v.description('longitude, from -180.00 to 180.00'),
          v.metadata({ examples: [115.67] }),
        ),
        from: v.pipe(
          v.number(),
          v.description('UV Index from value for protection datetime lookup. From 0 to 40.'),
          v.metadata({ examples: [2.5] }),
        ),
        to: v.pipe(
          v.number(),
          v.description('UV Index to value for protection datetime lookup. From 0 to 40.'),
          v.metadata({ examples: [3.6] }),
        ),
        alt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
            ),
            v.metadata({ examples: [1050] }),
          ),
        ),
        ozone: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
            ),
            v.metadata({ examples: [304.5] }),
          ),
        ),
      }),
    )
    .output(ProtectionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
