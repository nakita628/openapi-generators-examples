import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  MappingFieldsResponseSchema,
  MappingListResponseSchema,
  MappingResponseSchema,
  MappingSchemaSchema,
} from '../components'

export const getMappings = os
  .route({
    method: 'GET',
    path: '/mappings',
    tags: ['Mappings'],
    summary: 'List mappings',
    successDescription: 'Mappings',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[profile]?': type('string'),
      'filter[hepid]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[hep_alias]?': type('string'),
    }),
  )
  .output(MappingListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMappings = os
  .route({
    method: 'POST',
    path: '/mappings',
    tags: ['Mappings'],
    summary: 'Create mapping (admin)',
    successStatus: 201,
  })
  .input(MappingSchemaSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMappingsMappingId = os
  .route({
    method: 'GET',
    path: '/mappings/{mappingId}',
    tags: ['Mappings'],
    summary: 'Mapping by ID',
    successDescription: 'Mapping',
  })
  .input(type({ mappingId: type('string') }))
  .output(MappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMappingsMappingId = os
  .route({
    method: 'PUT',
    path: '/mappings/{mappingId}',
    tags: ['Mappings'],
    summary: 'Update mapping (admin)',
    successDescription: 'Updated',
  })
  .input(
    type({
      mappingId: type('string'),
      'guid?': type('string'),
      'profile?': type('string'),
      'hepid?': type('number.integer'),
      'hep_alias?': type('string'),
      'partid?': type('number.integer'),
      'version?': type('number.integer'),
      'retention?': type('number.integer'),
      'partition_step?': type('number.integer'),
      'create_index?': type({}),
      'create_table?': type('string'),
      'correlation_mapping?': type({}),
      'fields_mapping?': type({}),
      'fields_settings?': type({}),
      'schema_mapping?': type({}),
      'schema_settings?': type({}),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMappingsMappingId = os
  .route({
    method: 'DELETE',
    path: '/mappings/{mappingId}',
    tags: ['Mappings'],
    summary: 'Delete mapping (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ mappingId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMappingsFields = os
  .route({
    method: 'GET',
    path: '/mappings/fields',
    tags: ['Mappings'],
    summary: 'Mapping fields by profile',
    successDescription: 'Fields',
  })
  .input(
    type({
      hepid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      profile: type('string'),
    }),
  )
  .output(MappingFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
