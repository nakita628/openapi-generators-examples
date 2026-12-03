import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getJb2008: oc
    .route({
      method: 'GET',
      path: '/jb2008',
      tags: ['jb2008'],
      summary: 'Compute atmospheric density and temperatures\n',
      description: 'under given conditions.\n',
      successDescription: 'Successful atmospheric density calculation',
    })
    .input(
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2020] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [23] }),
        altitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [300] }),
        geodetic_latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        geodetic_longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        utc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] }),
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
    ),
  getNrlmsise00: oc
    .route({
      method: 'GET',
      path: '/nrlmsise00',
      tags: ['nrlmsise00'],
      summary: 'Compute atmospheric composition, density, and temperatures\n',
      description: 'at specified conditions.\n',
      successDescription: 'Successful atmospheric density calculation',
    })
    .input(
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2020] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [23] }),
        altitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [300] }),
        geodetic_latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        geodetic_longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        utc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] }),
        f107a: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        f107: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        ap: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
    ),
  getWamIpe: oc
    .route({
      method: 'GET',
      path: '/wam-ipe',
      tags: ['wam-ipe'],
      summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
      description:
        'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
      successDescription: 'Successful wam-ipe calculation',
    })
    .input(
      z.object({
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [42] }),
        altitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [300] }),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2020] }),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] }),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [23] }),
        hour: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [15] }),
        minute: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] }),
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
    ),
}
