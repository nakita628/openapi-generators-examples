import { os } from '@orpc/server'
import * as z from 'zod'

export const getMapsChrChromosomeMapKey = os
  .route({
    method: 'GET',
    path: '/maps/chr/{chromosome}/{mapKey}',
    tags: ['Chromosome', 'Map'],
    summary: 'Return a list of chromosomes',
  })
  .input(
    z.object({
      chromosome: z.string(),
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      mapKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
