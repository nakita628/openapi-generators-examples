import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const nrlmsise00Router = t.router({
  getNrlmsise00: t.procedure
    .input(
      z.object({
        year: z.int().meta({ examples: [2020] }),
        month: z.int().meta({ examples: [5] }),
        day: z.int().meta({ examples: [23] }),
        altitude: z.number().meta({ examples: [300] }),
        geodetic_latitude: z.number().meta({ examples: [42] }),
        geodetic_longitude: z.number().meta({ examples: [42] }),
        utc: z.number().meta({ examples: [2] }),
        f107a: z
          .number()
          .meta({ examples: [120] })
          .exactOptional(),
        f107: z
          .number()
          .meta({ examples: [120] })
          .exactOptional(),
        ap: z
          .number()
          .meta({ examples: [30] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Ar_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        H_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        He_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        N2_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        N_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        O2_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        O_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        anomalous_O_density: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        ap: z.object({ value: z.number().exactOptional() }).exactOptional(),
        at_alt_temp: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        exospheric_temp: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        f107: z
          .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
          .exactOptional(),
        f107a: z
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
