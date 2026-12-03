import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IndicesTypesAliasSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesTemplateMappingSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMappingTypeMappingSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesVersionNumberSchema,
} from '../components'

export const getTemplateName = os
  .route({
    method: 'GET',
    path: '/_template/{name}',
    tags: ['indices'],
    summary: 'Get legacy index templates',
    description:
      'Get information about one or more index templates.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
    deprecated: true,
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesTemplateMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateName = os
  .route({
    method: 'POST',
    path: '/_template/{name}',
    tags: ['indices'],
    summary: 'Create or update a legacy index template',
    description:
      'Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\nElasticsearch applies templates to new indices based on an index pattern that matches the index name.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\nComposable templates always take precedence over legacy templates.\nIf no composable template matches a new index, matching legacy templates are applied according to their order.\n\nIndex templates are only applied during index creation.\nChanges to index templates do not affect existing indices.\nSettings and mappings specified in create index API requests override any settings or mappings specified in an index template.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Indices matching multiple templates**\n\nMultiple index templates can potentially match an index, in this case, both the settings and mappings are merged into the final configuration of the index.\nThe order of the merging can be controlled using the order parameter, with lower order being applied first, and higher orders overriding them.\nNOTE: Multiple matching templates with the same order value will result in a non-deterministic merging order.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`,`manage`\n',
    deprecated: true,
  })
  .input(
    v.object({
      name: TypesNameSchema,
      create: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cause: v.optional(v.string()),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the index.'),
        ),
      ),
      index_patterns: v.optional(
        v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'Array of wildcard expressions used to match the names\nof indices during creation.',
          ),
        ),
      ),
      mappings: v.optional(
        v.pipe(TypesMappingTypeMappingSchema, v.description('Mapping for fields in the index.')),
      ),
      settings: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Configuration options for the index.'),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally. This number\nis not automatically generated by Elasticsearch.\nTo unset a version, replace the template without specifying one.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplateName = os
  .route({
    method: 'PUT',
    path: '/_template/{name}',
    tags: ['indices'],
    summary: 'Create or update a legacy index template',
    description:
      'Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\nElasticsearch applies templates to new indices based on an index pattern that matches the index name.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\nComposable templates always take precedence over legacy templates.\nIf no composable template matches a new index, matching legacy templates are applied according to their order.\n\nIndex templates are only applied during index creation.\nChanges to index templates do not affect existing indices.\nSettings and mappings specified in create index API requests override any settings or mappings specified in an index template.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Indices matching multiple templates**\n\nMultiple index templates can potentially match an index, in this case, both the settings and mappings are merged into the final configuration of the index.\nThe order of the merging can be controlled using the order parameter, with lower order being applied first, and higher orders overriding them.\nNOTE: Multiple matching templates with the same order value will result in a non-deterministic merging order.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`,`manage`\n',
    deprecated: true,
  })
  .input(
    v.object({
      name: TypesNameSchema,
      create: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cause: v.optional(v.string()),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the index.'),
        ),
      ),
      index_patterns: v.optional(
        v.pipe(
          v.union([v.string(), v.array(v.string())]),
          v.description(
            'Array of wildcard expressions used to match the names\nof indices during creation.',
          ),
        ),
      ),
      mappings: v.optional(
        v.pipe(TypesMappingTypeMappingSchema, v.description('Mapping for fields in the index.')),
      ),
      settings: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Configuration options for the index.'),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally. This number\nis not automatically generated by Elasticsearch.\nTo unset a version, replace the template without specifying one.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplateName = os
  .route({
    method: 'DELETE',
    path: '/_template/{name}',
    tags: ['indices'],
    summary: 'Delete a legacy index template',
    description:
      'IMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
    deprecated: true,
  })
  .input(
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplate = os
  .route({
    method: 'GET',
    path: '/_template',
    tags: ['indices'],
    summary: 'Get legacy index templates',
    description:
      'Get information about one or more index templates.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
    deprecated: true,
  })
  .input(
    v.object({
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesTemplateMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
