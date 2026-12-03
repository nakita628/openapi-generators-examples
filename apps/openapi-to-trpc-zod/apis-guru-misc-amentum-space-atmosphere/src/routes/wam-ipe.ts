import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const wamIpeRouter = t.router({
  getWamIpe: t.procedure
    .input(
      z.object({
        latitude: z.number().meta({ examples: [42] }),
        longitude: z.number().meta({ examples: [42] }),
        altitude: z.number().meta({ examples: [300] }),
        year: z.int().meta({ examples: [2020] }),
        month: z.int().meta({ examples: [5] }),
        day: z.int().meta({ examples: [23] }),
        hour: z.int().meta({ examples: [15] }),
        minute: z.int().meta({ examples: [10] }),
      }),
    )
    .output(
      z
        .object({
          N2_density: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Molecular nitrogen density in (/m3).\n' })
            .exactOptional(),
          O2_density: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Moleculary oxygen density in (/m3).\n' })
            .exactOptional(),
          O_density: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Oxygen atomic density in (/m3).\n' })
            .exactOptional(),
          eastward_wind_neutral: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Easterly component of neutral wind velocity in (m/s).\n' })
            .exactOptional(),
          northward_wind_neutral: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Northerly component of neutral wind velocity in (m/s).\n' })
            .exactOptional(),
          point: z
            .object({
              altitude: z.number().exactOptional(),
              latitude: z.number().exactOptional(),
              longitude: z.number().exactOptional(),
            })
            .meta({ description: 'The given point in the request.' })
            .exactOptional(),
          temp_neutral: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Temperature of the atmosphere in (K).\n' })
            .exactOptional(),
          total_mass_density: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Total mass density (kg/m3).\n' })
            .exactOptional(),
          upward_wind_neutral: z
            .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
            .meta({ description: 'Upward component of neutral wind velocity in (m/s).\n' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              N2_density: { units: '/m3', value: 1.8508440362185578e25 },
              O2_density: { units: '/m3', value: 5.005040353829904e24 },
              O_density: { units: '/m3', value: 4279507561218048 },
              eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
              northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
              point: { altitude: 327.6, latitude: 30, longitude: 348 },
              temp_neutral: { units: 'K', value: 296.2078 },
              total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
              upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
