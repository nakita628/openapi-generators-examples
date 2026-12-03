import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const wamIpeRouter = t.router({
  getWamIpe: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        longitude: v.pipe(v.number(), v.metadata({ examples: [42] })),
        altitude: v.pipe(v.number(), v.metadata({ examples: [300] })),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2020] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [23] })),
        hour: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
        minute: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            N2_density: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Molecular nitrogen density in (/m3).\n'),
            ),
            O2_density: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Moleculary oxygen density in (/m3).\n'),
            ),
            O_density: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Oxygen atomic density in (/m3).\n'),
            ),
            eastward_wind_neutral: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Easterly component of neutral wind velocity in (m/s).\n'),
            ),
            northward_wind_neutral: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Northerly component of neutral wind velocity in (m/s).\n'),
            ),
            point: v.pipe(
              v.partial(
                v.object({ altitude: v.number(), latitude: v.number(), longitude: v.number() }),
              ),
              v.description('The given point in the request.'),
            ),
            temp_neutral: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Temperature of the atmosphere in (K).\n'),
            ),
            total_mass_density: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Total mass density (kg/m3).\n'),
            ),
            upward_wind_neutral: v.pipe(
              v.partial(v.object({ units: v.string(), value: v.number() })),
              v.description('Upward component of neutral wind velocity in (m/s).\n'),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
