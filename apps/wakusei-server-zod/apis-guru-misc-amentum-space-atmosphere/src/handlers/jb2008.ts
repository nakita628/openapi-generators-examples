import { os } from '@orpc/server'
import * as z from 'zod'

export const getJb2008 = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
