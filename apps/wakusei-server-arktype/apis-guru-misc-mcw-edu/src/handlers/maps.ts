import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMapsChrChromosomeMapKey = os
  .route({
    method: 'GET',
    path: '/maps/chr/{chromosome}/{mapKey}',
    tags: ['Chromosome', 'Map'],
    summary: 'Return a list of chromosomes',
  })
  .input(
    type({
      chromosome: type('string'),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
