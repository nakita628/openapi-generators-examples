import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMapsChrChromosomeMapKey = os
  .route({
    method: 'GET',
    path: '/maps/chr/{chromosome}/{mapKey}',
    tags: ['Chromosome', 'Map'],
    summary: 'Return a list of chromosomes',
  })
  .input(
    v.object({
      chromosome: v.string(),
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

export const getMapsChrMapKey = os
  .route({
    method: 'GET',
    path: '/maps/chr/{mapKey}',
    tags: ['Chromosome', 'Map'],
    summary: 'Return a list of chromosomes',
  })
  .input(
    v.object({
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

export const getMapsSpeciesTypeKey = os
  .route({
    method: 'GET',
    path: '/maps/{speciesTypeKey}',
    tags: ['Map'],
    summary: 'Return a list of assemblies',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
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
