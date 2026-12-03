import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'filter[profile]': z.string().exactOptional(),
      'filter[hepid]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[hep_alias]': z.string().exactOptional(),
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
  .input(z.object({ mappingId: z.string() }))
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
    z.object({
      mappingId: z.string(),
      guid: z.string().exactOptional(),
      profile: z.string().exactOptional(),
      hepid: z.int().exactOptional(),
      hep_alias: z.string().exactOptional(),
      partid: z.int().exactOptional(),
      version: z.int().exactOptional(),
      retention: z.int().exactOptional(),
      partition_step: z.int().exactOptional(),
      create_index: z.object({}).exactOptional(),
      create_table: z.string().exactOptional(),
      correlation_mapping: z.object({}).exactOptional(),
      fields_mapping: z.object({}).exactOptional(),
      fields_settings: z.object({}).exactOptional(),
      schema_mapping: z.object({}).exactOptional(),
      schema_settings: z.object({}).exactOptional(),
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
  .input(z.object({ mappingId: z.string() }))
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
    z.object({
      hepid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      profile: z.string(),
    }),
  )
  .output(MappingFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
