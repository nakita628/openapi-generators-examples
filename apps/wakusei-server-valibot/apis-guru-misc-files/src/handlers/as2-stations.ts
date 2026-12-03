import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(As2StationEntitySchema))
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
    v.object({
      id: v.pipe(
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
    v.object({
      id: v.pipe(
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
    v.object({
      id: v.pipe(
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
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
