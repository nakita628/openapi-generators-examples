import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      mappings_override: v.optional(
        v.pipe(
          TypesMappingTypeMappingSchema,
          v.description('Mappings overrides to be applied to the destination index (optional)'),
        ),
      ),
      settings_override: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Settings overrides to be applied to the destination index (optional)'),
        ),
      ),
      remove_index_blocks: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If index blocks should be removed when creating destination index (optional)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: v.boolean(),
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
    v.object({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      mappings_override: v.optional(
        v.pipe(
          TypesMappingTypeMappingSchema,
          v.description('Mappings overrides to be applied to the destination index (optional)'),
        ),
      ),
      settings_override: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Settings overrides to be applied to the destination index (optional)'),
        ),
      ),
      remove_index_blocks: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If index blocks should be removed when creating destination index (optional)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
