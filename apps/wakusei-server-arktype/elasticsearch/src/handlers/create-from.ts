import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      'mappings_override?': TypesMappingTypeMappingSchema.describe(
        'Mappings overrides to be applied to the destination index (optional)',
      ),
      'settings_override?': IndicesTypesIndexSettingsSchema.describe(
        'Settings overrides to be applied to the destination index (optional)',
      ),
      'remove_index_blocks?': type('boolean').describe(
        'If index blocks should be removed when creating destination index (optional)',
      ),
    }),
  )
  .output(
    type({ acknowledged: 'boolean', index: TypesIndexNameSchema, shards_acknowledged: 'boolean' }),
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
    type({
      source: TypesIndexNameSchema,
      dest: TypesIndexNameSchema,
      'mappings_override?': TypesMappingTypeMappingSchema.describe(
        'Mappings overrides to be applied to the destination index (optional)',
      ),
      'settings_override?': IndicesTypesIndexSettingsSchema.describe(
        'Settings overrides to be applied to the destination index (optional)',
      ),
      'remove_index_blocks?': type('boolean').describe(
        'If index blocks should be removed when creating destination index (optional)',
      ),
    }),
  )
  .output(
    type({ acknowledged: 'boolean', index: TypesIndexNameSchema, shards_acknowledged: 'boolean' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
