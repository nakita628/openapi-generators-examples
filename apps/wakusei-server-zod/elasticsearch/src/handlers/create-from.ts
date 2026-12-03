import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesTypesIndexSettingsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
} from '../components'

export const postCreateFromSourceDest = os
  .route({
    method: 'POST',
    path: '/_create_from/{source}/{dest}',
    tags: ['migration'],
    summary: 'Create an index from a source index',
    description:
      'Copy the mappings and settings from the source index to a destination index while allowing request settings and mappings to override the source values.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    z.object({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      mappings_override: TypesMappingTypeMappingSchema.meta({
        description: 'Mappings overrides to be applied to the destination index (optional)',
      }).exactOptional(),
      settings_override: IndicesTypesIndexSettingsSchema.meta({
        description: 'Settings overrides to be applied to the destination index (optional)',
      }).exactOptional(),
      remove_index_blocks: z
        .boolean()
        .default(true)
        .meta({
          description:
            'If index blocks should be removed when creating destination index (optional)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      acknowledged: z.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCreateFromSourceDest = os
  .route({
    method: 'PUT',
    path: '/_create_from/{source}/{dest}',
    tags: ['migration'],
    summary: 'Create an index from a source index',
    description:
      'Copy the mappings and settings from the source index to a destination index while allowing request settings and mappings to override the source values.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    z.object({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      mappings_override: TypesMappingTypeMappingSchema.meta({
        description: 'Mappings overrides to be applied to the destination index (optional)',
      }).exactOptional(),
      settings_override: IndicesTypesIndexSettingsSchema.meta({
        description: 'Settings overrides to be applied to the destination index (optional)',
      }).exactOptional(),
      remove_index_blocks: z
        .boolean()
        .default(true)
        .meta({
          description:
            'If index blocks should be removed when creating destination index (optional)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      acknowledged: z.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
