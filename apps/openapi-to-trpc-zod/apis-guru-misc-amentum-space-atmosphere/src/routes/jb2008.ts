import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const jb2008Router = t.router({
  getJb2008: t.procedure
    .input(
      z.object({
        year: z.int().meta({ examples: [2020] }),
        month: z.int().meta({ examples: [5] }),
        day: z.int().meta({ examples: [23] }),
        altitude: z.number().meta({ examples: [300] }),
        geodetic_latitude: z.number().meta({ examples: [42] }),
        geodetic_longitude: z.number().meta({ examples: [42] }),
        utc: z.number().meta({ examples: [2] }),
      }),
    )
    .output(
      z.object({
        at_alt_temp: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        exospheric_temp: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        total_mass_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
