import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonIndicesSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexTemplateDataStreamConfigurationSchema,
  IndicesCommonIndexTemplateSummarySchema,
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
} from '../components'

export const getIndexTemplate = os
  .route({ method: 'GET', path: '/_index_template', description: 'Returns an index template.' })
  .input(
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ index_templates: v.array(IndicesGetIndexTemplateIndexTemplateItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulate = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate',
    description: 'Simulate resolving the given template name or body.',
  })
  .input(
    v.object({
      cause: v.optional(
        v.pipe(
          v.optional(v.string(), 'false'),
          v.description(
            'User defined reason for dry-run creating the new template for simulation purposes.',
          ),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      index_patterns: CommonNamesSchema,
      composed_of: v.optional(
        v.pipe(
          v.array(CommonNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(IndicesCommonIndexTemplateSummarySchema),
      version: v.optional(CommonVersionNumberSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          ),
        ),
      ),
      _meta: v.optional(CommonMetadataSchema),
      allow_auto_create: v.optional(
        v.pipe(v.boolean(), v.description('Whether the template allows automatic index creation.')),
      ),
      data_stream: v.optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
    }),
  )
  .output(
    v.object({
      overlapping: v.optional(v.array(IndicesSimulateTemplateOverlappingSchema)),
      template: IndicesSimulateTemplateTemplateSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulateIndexName = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate_index/{name}',
    description:
      'Simulate matching the given index name against the index templates in the system.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      allow_auto_create: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
          ),
        ),
      ),
      index_patterns: v.optional(CommonIndicesSchema),
      composed_of: v.optional(
        v.pipe(
          v.array(CommonNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: v.optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          ),
        ),
      ),
      version: v.optional(CommonVersionNumberSchema),
      _meta: v.optional(CommonMetadataSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        overlapping: v.array(IndicesSimulateTemplateOverlappingSchema),
        template: IndicesSimulateTemplateTemplateSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateSimulateName = os
  .route({
    method: 'POST',
    path: '/_index_template/_simulate/{name}',
    description: 'Simulate resolving the given template name or body.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cause: v.optional(
        v.pipe(
          v.optional(v.string(), 'false'),
          v.description(
            'User defined reason for dry-run creating the new template for simulation purposes.',
          ),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      index_patterns: CommonNamesSchema,
      composed_of: v.optional(
        v.pipe(
          v.array(CommonNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(IndicesCommonIndexTemplateSummarySchema),
      version: v.optional(CommonVersionNumberSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          ),
        ),
      ),
      _meta: v.optional(CommonMetadataSchema),
      allow_auto_create: v.optional(
        v.pipe(v.boolean(), v.description('Whether the template allows automatic index creation.')),
      ),
      data_stream: v.optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
    }),
  )
  .output(
    v.object({
      overlapping: v.optional(v.array(IndicesSimulateTemplateOverlappingSchema)),
      template: IndicesSimulateTemplateTemplateSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTemplateName = os
  .route({
    method: 'GET',
    path: '/_index_template/{name}',
    description: 'Returns an index template.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(v.object({ index_templates: v.array(IndicesGetIndexTemplateIndexTemplateItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTemplateName = os
  .route({
    method: 'POST',
    path: '/_index_template/{name}',
    description: 'Creates or updates an index template.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cause: v.optional(
        v.pipe(
          v.optional(v.string(), 'false'),
          v.description('User defined reason for creating/updating the index template.'),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      index_patterns: v.optional(CommonIndicesSchema),
      composed_of: v.optional(
        v.pipe(
          v.array(CommonNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: v.optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          ),
        ),
      ),
      version: v.optional(CommonVersionNumberSchema),
      _meta: v.optional(CommonMetadataSchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexTemplateName = os
  .route({
    method: 'PUT',
    path: '/_index_template/{name}',
    description: 'Creates or updates an index template.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cause: v.optional(
        v.pipe(
          v.optional(v.string(), 'false'),
          v.description('User defined reason for creating/updating the index template.'),
        ),
      ),
      cluster_manager_timeout: v.optional(CommonDurationSchema),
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
      master_timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
      index_patterns: v.optional(CommonIndicesSchema),
      composed_of: v.optional(
        v.pipe(
          v.array(CommonNameSchema),
          v.description(
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          ),
        ),
      ),
      template: v.optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: v.optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          ),
        ),
      ),
      version: v.optional(CommonVersionNumberSchema),
      _meta: v.optional(CommonMetadataSchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexTemplateName = os
  .route({
    method: 'DELETE',
    path: '/_index_template/{name}',
    description: 'Deletes an index template.',
  })
  .input(
    v.object({
      name: CommonNameSchema,
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      master_timeout: v.optional(CommonDurationSchema),
      timeout: v.optional(CommonDurationSchema),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
