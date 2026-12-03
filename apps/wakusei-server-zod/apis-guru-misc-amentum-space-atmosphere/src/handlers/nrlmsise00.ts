import { os } from '@orpc/server'
import * as z from 'zod'

export const getNrlmsise00 = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2020] }),
      month: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [5] }),
      day: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
