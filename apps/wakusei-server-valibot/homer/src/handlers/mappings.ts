import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'filter[profile]': v.optional(v.string()),
      'filter[hepid]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'filter[hep_alias]': v.optional(v.string()),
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
  .input(v.object({ mappingId: v.string() }))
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
    v.object({
      mappingId: v.string(),
      guid: v.optional(v.string()),
      profile: v.optional(v.string()),
      hepid: v.optional(v.pipe(v.number(), v.integer())),
      hep_alias: v.optional(v.string()),
      partid: v.optional(v.pipe(v.number(), v.integer())),
      version: v.optional(v.pipe(v.number(), v.integer())),
      retention: v.optional(v.pipe(v.number(), v.integer())),
      partition_step: v.optional(v.pipe(v.number(), v.integer())),
      create_index: v.optional(v.object({})),
      create_table: v.optional(v.string()),
      correlation_mapping: v.optional(v.object({})),
      fields_mapping: v.optional(v.object({})),
      fields_settings: v.optional(v.object({})),
      schema_mapping: v.optional(v.object({})),
      schema_settings: v.optional(v.object({})),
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
  .input(v.object({ mappingId: v.string() }))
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
    v.object({
      hepid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      profile: v.string(),
    }),
  )
  .output(MappingFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
