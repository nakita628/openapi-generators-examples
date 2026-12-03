import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStrainsAll = os
  .route({
    method: 'GET',
    path: '/strains/all',
    tags: ['Rat Strain'],
    summary: 'Return all active strains in RGD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsChrStartStopMapKey = os
  .route({
    method: 'GET',
    path: '/strains/{chr}/{start}/{stop}/{mapKey}',
    tags: ['Rat Strain'],
    summary: 'Return all active strains by position',
  })
  .input(
    v.object({
      chr: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      stop: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      mapKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStrainsRgdId = os
  .route({
    method: 'GET',
    path: '/strains/{rgdId}',
    tags: ['Rat Strain'],
    summary: 'Return a strain by RGD ID',
  })
  .input(
    v.object({
      rgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
