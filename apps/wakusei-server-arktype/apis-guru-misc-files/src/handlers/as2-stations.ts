import { os } from '@orpc/server'
import { type } from 'arktype'
import { As2StationEntitySchema } from '../components'

export const getAs2Stations = os
  .route({
    method: 'GET',
    path: '/as2_stations',
    tags: ['as2_stations'],
    summary: 'List As2 Stations',
    description: 'List As2 Stations',
    successDescription: 'A list of As2Stations objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(As2StationEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAs2Stations = os
  .route({
    method: 'POST',
    path: '/as2_stations',
    tags: ['as2_stations'],
    summary: 'Create As2 Station',
    description: 'Create As2 Station',
    successStatus: 201,
    successDescription: 'The As2Stations object.',
  })
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAs2StationsId = os
  .route({
    method: 'GET',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Show As2 Station',
    description: 'Show As2 Station',
    successDescription: 'The As2Stations object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAs2StationsId = os
  .route({
    method: 'DELETE',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Delete As2 Station',
    description: 'Delete As2 Station',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAs2StationsId = os
  .route({
    method: 'PATCH',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Update As2 Station',
    description: 'Update As2 Station',
    successDescription: 'The As2Stations object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
