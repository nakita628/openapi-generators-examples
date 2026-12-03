import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      year: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [2020] }),
      ),
      month: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [5] }),
      ),
      day: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [23] }),
      ),
      altitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [300] }),
      ),
      geodetic_latitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [42] }),
      ),
      geodetic_longitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [42] }),
      ),
      utc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        at_alt_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
        exospheric_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
        total_mass_density: v.partial(v.object({ units: v.string(), value: v.number() })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
