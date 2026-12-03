import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesTypesDataStreamVisibilitySchema,
  IndicesTypesIndexTemplateDataStreamConfigurationSchema,
  IndicesTypesIndexTemplateSummarySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIndicesSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesVersionNumberSchema,
} from '../components'

export const getIndexTemplateName = os
  .route({
    method: 'GET',
    path: '/_index_template/{name}',
    tags: ['indices'],
    summary: 'Get index templates',
    description:
      'Get information about one or more index templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
  })
  .input(
    v.object({
      name: TypesNameSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_managed_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ index_templates: v.array(IndicesGetIndexTemplateIndexTemplateItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateName = os
  .route({
    method: 'POST',
    path: '/_index_template/{name}',
    tags: ['indices'],
    summary: 'Create or update an index template',
    description:
      "Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\n\nElasticsearch applies templates to new indices based on an wildcard pattern that matches the index name.\nIndex templates are applied during data stream or index creation.\nFor data streams, these settings and mappings are applied when the stream's backing indices are created.\nSettings and mappings specified in a create index API request override any settings or mappings specified in an index template.\nChanges to index templates do not affect existing indices, including the existing backing indices of a data stream.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Multiple matching templates**\n\nIf multiple index templates match the name of a new index or data stream, the template with the highest priority is used.\n\nMultiple templates with overlapping index patterns at the same priority are not allowed and an error will be thrown when attempting to create a template matching an existing index template at identical priorities.\n\n**Composing aliases, mappings, and settings**\n\nWhen multiple component templates are specified in the `composed_of` field for an index template, they are merged in the order specified, meaning that later component templates override earlier component templates.\nAny mappings, settings, or aliases from the parent index template are merged in next.\nFinally, any configuration on the index request itself is merged.\nMapping definitions are merged recursively, which means that later mapping components can introduce new field mappings and update the mapping configuration.\nIf a field mapping is already contained in an earlier component, its definition will be completely overwritten by the later one.\nThis recursive merging strategy applies not only to field mappings, but also root options like `dynamic_templates` and `meta`.\nIf an earlier component contains a `dynamic_templates` block, then by default new `dynamic_templates` entries are appended onto the end.\nIf an entry already exists with the same key, then it is overwritten by the new definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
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
      cause: v.optional(v.optional(v.string(), 'api')),
      index_patterns: v.optional(
        v.pipe(
          TypesIndicesSchema,
          v.description(
            'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
          ),
        ),
      ),
      composed_of: v.optional(
        v.pipe(
          v.array(TypesNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(
        v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
          ),
        ),
      ),
      data_stream: v.optional(
        v.pipe(
          IndicesTypesDataStreamVisibilitySchema,
          v.description(
            'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.\nExternal systems can use these version numbers to simplify template management.\nTo unset a version, replace the template without specifying one.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional user metadata about the index template.\nIt may have any contents.\nIt is not automatically generated or used by Elasticsearch.\nThis user-defined object is stored in the cluster state, so keeping it short is preferable\nTo unset the metadata, replace the template without specifying it.',
          ),
        ),
      ),
      allow_auto_create: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
          ),
        ),
      ),
      ignore_missing_component_templates: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexTemplateName = os
  .route({
    method: 'PUT',
    path: '/_index_template/{name}',
    tags: ['indices'],
    summary: 'Create or update an index template',
    description:
      "Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\n\nElasticsearch applies templates to new indices based on an wildcard pattern that matches the index name.\nIndex templates are applied during data stream or index creation.\nFor data streams, these settings and mappings are applied when the stream's backing indices are created.\nSettings and mappings specified in a create index API request override any settings or mappings specified in an index template.\nChanges to index templates do not affect existing indices, including the existing backing indices of a data stream.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Multiple matching templates**\n\nIf multiple index templates match the name of a new index or data stream, the template with the highest priority is used.\n\nMultiple templates with overlapping index patterns at the same priority are not allowed and an error will be thrown when attempting to create a template matching an existing index template at identical priorities.\n\n**Composing aliases, mappings, and settings**\n\nWhen multiple component templates are specified in the `composed_of` field for an index template, they are merged in the order specified, meaning that later component templates override earlier component templates.\nAny mappings, settings, or aliases from the parent index template are merged in next.\nFinally, any configuration on the index request itself is merged.\nMapping definitions are merged recursively, which means that later mapping components can introduce new field mappings and update the mapping configuration.\nIf a field mapping is already contained in an earlier component, its definition will be completely overwritten by the later one.\nThis recursive merging strategy applies not only to field mappings, but also root options like `dynamic_templates` and `meta`.\nIf an earlier component contains a `dynamic_templates` block, then by default new `dynamic_templates` entries are appended onto the end.\nIf an entry already exists with the same key, then it is overwritten by the new definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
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
      cause: v.optional(v.optional(v.string(), 'api')),
      index_patterns: v.optional(
        v.pipe(
          TypesIndicesSchema,
          v.description(
            'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
          ),
        ),
      ),
      composed_of: v.optional(
        v.pipe(
          v.array(TypesNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(
        v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
          ),
        ),
      ),
      data_stream: v.optional(
        v.pipe(
          IndicesTypesDataStreamVisibilitySchema,
          v.description(
            'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.\nExternal systems can use these version numbers to simplify template management.\nTo unset a version, replace the template without specifying one.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional user metadata about the index template.\nIt may have any contents.\nIt is not automatically generated or used by Elasticsearch.\nThis user-defined object is stored in the cluster state, so keeping it short is preferable\nTo unset the metadata, replace the template without specifying it.',
          ),
        ),
      ),
      allow_auto_create: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
          ),
        ),
      ),
      ignore_missing_component_templates: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexTemplateName = os
  .route({
    method: 'DELETE',
    path: '/_index_template/{name}',
    tags: ['indices'],
    summary: 'Delete an index template',
    description:
      'The provided <index-template> may contain multiple template names separated by a comma. If multiple template\nnames are specified then there is no wildcard support and the provided names should match completely with\nexisting templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
  })
  .input(
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTemplate = os
  .route({
    method: 'GET',
    path: '/_index_template',
    tags: ['indices'],
    summary: 'Get index templates',
    description:
      'Get information about one or more index templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
  })
  .input(
    v.object({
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_managed_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ index_templates: v.array(IndicesGetIndexTemplateIndexTemplateItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulateIndexName = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate_index/{name}',
    tags: ['indices'],
    summary: 'Simulate an index',
    description:
      'Get the index configuration that would be applied to the specified index from an existing index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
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
      cause: v.optional(v.optional(v.string(), 'false')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      index_patterns: v.pipe(
        TypesNamesSchema,
        v.description(
          'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
        ),
      ),
      composed_of: v.pipe(
        v.array(TypesNameSchema),
        v.description(
          'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
        ),
      ),
      template: v.optional(
        v.pipe(
          IndicesTypesIndexTemplateSummarySchema,
          v.description(
            'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional user metadata about the index template. May have any contents.\nThis map is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      allow_auto_create: v.optional(v.boolean()),
      data_stream: v.optional(
        v.pipe(
          IndicesTypesIndexTemplateDataStreamConfigurationSchema,
          v.description(
            'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Marks this index template as deprecated.\nWhen creating or updating a non-deprecated index template that uses deprecated components,\nElasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
      ignore_missing_component_templates: v.optional(
        v.pipe(
          TypesNamesSchema,
          v.description('A list of component template names that are allowed to be absent.'),
        ),
      ),
      created_date: v.optional(
        v.pipe(
          TypesDateTimeSchema,
          v.description(
            'Date and time when the index template was created. Only returned if the `human` query parameter is `true`.',
          ),
        ),
      ),
      created_date_millis: v.optional(
        v.pipe(
          TypesEpochTimeUnitMillisSchema,
          v.description(
            'Date and time when the index template was created, in milliseconds since the epoch.',
          ),
        ),
      ),
      modified_date: v.optional(
        v.pipe(
          TypesDateTimeSchema,
          v.description(
            'Date and time when the index template was last modified. Only returned if the `human` query parameter is `true`.',
          ),
        ),
      ),
      modified_date_millis: v.optional(
        v.pipe(
          TypesEpochTimeUnitMillisSchema,
          v.description(
            'Date and time when the index template was last modified, in milliseconds since the epoch.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      overlapping: v.optional(v.array(IndicesSimulateTemplateOverlappingSchema)),
      template: IndicesSimulateTemplateTemplateSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulate = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate',
    tags: ['indices'],
    summary: 'Simulate an index template',
    description:
      'Get the index configuration that would be applied by a particular index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
  })
  .input(
    v.object({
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
      cause: v.optional(v.optional(v.string(), 'false')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_auto_create: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
          ),
        ),
      ),
      index_patterns: v.optional(
        v.pipe(
          TypesIndicesSchema,
          v.description(
            'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
          ),
        ),
      ),
      composed_of: v.optional(
        v.pipe(
          v.array(TypesNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(
        v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
          ),
        ),
      ),
      data_stream: v.optional(
        v.pipe(
          IndicesTypesDataStreamVisibilitySchema,
          v.description(
            'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional user metadata about the index template.\nMay have any contents.\nThis map is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      ignore_missing_component_templates: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      overlapping: v.optional(v.array(IndicesSimulateTemplateOverlappingSchema)),
      template: IndicesSimulateTemplateTemplateSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulateName = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate/{name}',
    tags: ['indices'],
    summary: 'Simulate an index template',
    description:
      'Get the index configuration that would be applied by a particular index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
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
      cause: v.optional(v.optional(v.string(), 'false')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_auto_create: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
          ),
        ),
      ),
      index_patterns: v.optional(
        v.pipe(
          TypesIndicesSchema,
          v.description(
            'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
          ),
        ),
      ),
      composed_of: v.optional(
        v.pipe(
          v.array(TypesNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(
        v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
          ),
        ),
      ),
      data_stream: v.optional(
        v.pipe(
          IndicesTypesDataStreamVisibilitySchema,
          v.description(
            'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
          ),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      version: v.optional(
        v.pipe(
          TypesVersionNumberSchema,
          v.description(
            'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'Optional user metadata about the index template.\nMay have any contents.\nThis map is not automatically generated by Elasticsearch.',
          ),
        ),
      ),
      ignore_missing_component_templates: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      overlapping: v.optional(v.array(IndicesSimulateTemplateOverlappingSchema)),
      template: IndicesSimulateTemplateTemplateSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
