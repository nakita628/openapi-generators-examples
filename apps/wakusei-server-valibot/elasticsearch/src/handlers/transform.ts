import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GlobalReindexSourceSchema,
  IndicesTypesIndexStateSchema,
  MlTypesTransformAuthorizationSchema,
  TransformGetNodeStatsTransformNodeFullStatsSchema,
  TransformGetTransformStatsTransformStatsSchema,
  TransformGetTransformTransformSummarySchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesVersionStringSchema,
} from '../components'

export const getTransformTransformId = os
  .route({
    method: 'GET',
    path: '/_transform/{transform_id}',
    tags: ['transform'],
    summary: 'Get transforms',
    description:
      'Get configuration information for transforms.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesNamesSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      exclude_generated: v.optional(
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
  .output(
    v.object({
      count: v.number(),
      transforms: v.array(TransformGetTransformTransformSummarySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransformTransformId = os
  .route({
    method: 'PUT',
    path: '/_transform/{transform_id}',
    tags: ['transform'],
    summary: 'Create a transform',
    description:
      'Creates a transform.\n\nA transform copies data from source indices, transforms it, and persists it into an entity-centric destination index. You can also think of the destination index as a two-dimensional tabular data structure (known as\na data frame). The ID for each document in the data frame is generated from a hash of the entity, so there is a\nunique row per entity.\n\nYou must choose either the latest or pivot method for your transform; you cannot use both in a single transform. If\nyou choose to use the pivot method for your transform, the entities are defined by the set of `group_by` fields in\nthe pivot object. If you choose to use the latest method, the entities are defined by the `unique_key` field values\nin the latest object.\n\nYou must have `create_index`, `index`, and `read` privileges on the destination index and `read` and\n`view_index_metadata` privileges on the source indices. When Elasticsearch security features are enabled, the\ntransform remembers which roles the user that created it had at the time of creation and uses those same roles. If\nthose roles do not have the required privileges on the source and destination indices, the transform fails when it\nattempts unauthorized operations.\n\nNOTE: You must use Kibana or this API to create a transform. Do not add a transform directly into any\n`.transform-internal*` indices using the Elasticsearch index API. If Elasticsearch security features are enabled, do\nnot give users any privileges on `.transform-internal*` indices. If you used transforms prior to 7.5, also do not\ngive users any privileges on `.data-frame-internal*` indices.\n\n## Required authorization\n\n* Index privileges: `create_index`,`read`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      defer_validation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.pipe(
        TransformTypesDestinationSchema,
        v.description('The destination for the transform.'),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          ),
        ),
      ),
      latest: v.optional(
        v.pipe(
          TransformTypesLatestSchema,
          v.description(
            'The latest method transforms the data by finding the latest document for each unique key.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
      ),
      pivot: v.optional(
        v.pipe(
          TransformTypesPivotSchema,
          v.description(
            'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
          ),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          TransformTypesRetentionPolicyContainerSchema,
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      source: v.pipe(
        TransformTypesSourceSchema,
        v.description('The source of the data for the transform.'),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransformTransformId = os
  .route({
    method: 'DELETE',
    path: '/_transform/{transform_id}',
    tags: ['transform'],
    summary: 'Delete a transform',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      delete_dest_index: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformNodeStats = os
  .route({
    method: 'GET',
    path: '/_transform/_node_stats',
    tags: ['transform'],
    summary: 'Get node stats',
    description:
      'Get per-node information about transform usage.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .output(TransformGetNodeStatsTransformNodeFullStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransform = os
  .route({
    method: 'GET',
    path: '/_transform',
    tags: ['transform'],
    summary: 'Get transforms',
    description:
      'Get configuration information for transforms.\n\n## Required authorization\n\n* Cluster privileges: `monitor_transform`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      exclude_generated: v.optional(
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
  .output(
    v.object({
      count: v.number(),
      transforms: v.array(TransformGetTransformTransformSummarySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformTransformIdStats = os
  .route({
    method: 'GET',
    path: '/_transform/{transform_id}/_stats',
    tags: ['transform'],
    summary: 'Get transform stats',
    description:
      'Get usage information for transforms.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `monitor_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesNamesSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      basic: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      count: v.number(),
      transforms: v.array(TransformGetTransformStatsTransformStatsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformTransformIdPreview = os
  .route({
    method: 'GET',
    path: '/_transform/{transform_id}/_preview',
    tags: ['transform'],
    summary: 'Preview a transform',
    description:
      'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.optional(
        v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
      ),
      pivot: v.optional(
        v.pipe(
          TransformTypesPivotSchema,
          v.description(
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          TransformTypesRetentionPolicyContainerSchema,
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
        ),
      ),
      latest: v.optional(
        v.pipe(
          TransformTypesLatestSchema,
          v.description(
            'The latest method transforms the data by finding the latest document for\neach unique key.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      generated_dest_index: IndicesTypesIndexStateSchema,
      preview: v.array(v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdPreview = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_preview',
    tags: ['transform'],
    summary: 'Preview a transform',
    description:
      'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.optional(
        v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
      ),
      pivot: v.optional(
        v.pipe(
          TransformTypesPivotSchema,
          v.description(
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          TransformTypesRetentionPolicyContainerSchema,
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
        ),
      ),
      latest: v.optional(
        v.pipe(
          TransformTypesLatestSchema,
          v.description(
            'The latest method transforms the data by finding the latest document for\neach unique key.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      generated_dest_index: IndicesTypesIndexStateSchema,
      preview: v.array(v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransformPreview = os
  .route({
    method: 'GET',
    path: '/_transform/_preview',
    tags: ['transform'],
    summary: 'Preview a transform',
    description:
      'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.optional(
        v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
      ),
      pivot: v.optional(
        v.pipe(
          TransformTypesPivotSchema,
          v.description(
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          TransformTypesRetentionPolicyContainerSchema,
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
        ),
      ),
      latest: v.optional(
        v.pipe(
          TransformTypesLatestSchema,
          v.description(
            'The latest method transforms the data by finding the latest document for\neach unique key.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      generated_dest_index: IndicesTypesIndexStateSchema,
      preview: v.array(v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformPreview = os
  .route({
    method: 'POST',
    path: '/_transform/_preview',
    tags: ['transform'],
    summary: 'Preview a transform',
    description:
      'Generates a preview of the results that you will get when you create a transform with the same configuration.\n\nIt returns a maximum of 100 results. The calculations are based on all the current data in the source index. It also\ngenerates a list of mappings and settings for the destination index. These values are determined based on the field\ntypes of the source index and the transform aggregations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.optional(
        v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
      ),
      pivot: v.optional(
        v.pipe(
          TransformTypesPivotSchema,
          v.description(
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          TransformTypesRetentionPolicyContainerSchema,
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
        ),
      ),
      latest: v.optional(
        v.pipe(
          TransformTypesLatestSchema,
          v.description(
            'The latest method transforms the data by finding the latest document for\neach unique key.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      generated_dest_index: IndicesTypesIndexStateSchema,
      preview: v.array(v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdReset = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_reset',
    tags: ['transform'],
    summary: 'Reset a transform',
    description:
      'Before you can reset it, you must stop it; alternatively, use the `force` query parameter.\nIf the destination index was created by the transform, it is deleted.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdScheduleNow = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_schedule_now',
    tags: ['transform'],
    summary: 'Schedule a transform to start now',
    description:
      'Instantly run a transform to process data.\nIf you run this API, the transform will process the new data instantly,\nwithout waiting for the configured frequency interval. After the API is called,\nthe transform will be processed again at `now + frequency` unless the API\nis called again in the meantime.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      defer: v.optional(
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
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformSetUpgradeMode = os
  .route({
    method: 'POST',
    path: '/_transform/set_upgrade_mode',
    tags: ['transform'],
    summary: 'Set upgrade_mode for transform indices',
    description:
      'Sets a cluster wide upgrade_mode setting that prepares transform\nindices for an upgrade.\nWhen upgrading your cluster, in some circumstances you must restart your\nnodes and reindex your transform indices. In those circumstances,\nthere must be no transforms running. You can close the transforms,\ndo the upgrade, then open all the transforms again. Alternatively,\nyou can use this API to temporarily halt tasks associated with the transforms\nand prevent new transforms from opening. You can also use this API\nduring upgrades that do not require you to reindex your transform\nindices, though stopping transforms is not a requirement in that case.\nYou can see the current value for the upgrade_mode setting by using the get\ntransform info API.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdStart = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_start',
    tags: ['transform'],
    summary: 'Start a transform',
    description:
      'When you start a transform, it creates the destination index if it does not already exist. The `number_of_shards` is\nset to `1` and the `auto_expand_replicas` is set to `0-1`. If it is a pivot transform, it deduces the mapping\ndefinitions for the destination index from the source indices and the transform aggregations. If fields in the\ndestination index are derived from scripts (as in the case of `scripted_metric` or `bucket_script` aggregations),\nthe transform uses dynamic mappings unless an index template exists. If it is a latest transform, it does not deduce\nmapping definitions; it uses dynamic mappings. To use explicit mappings, create the destination index before you\nstart the transform. Alternatively, you can create an index template, though it does not affect the deduced mappings\nin a pivot transform.\n\nWhen the transform starts, a series of validations occur to ensure its success. If you deferred validation when you\ncreated the transform, they occur when you start the transform—​with the exception of privilege checks. When\nElasticsearch security features are enabled, the transform remembers which roles the user that created it had at the\ntime of creation and uses those same roles. If those roles do not have the required privileges on the source and\ndestination indices, the transform fails when it attempts unauthorized operations.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      from: v.optional(v.string()),
      initial_delay: v.optional(TypesDurationSchema),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdStop = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_stop',
    tags: ['transform'],
    summary: 'Stop transforms',
    description:
      'Stops one or more transforms.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesNameSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_checkpoint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_completion: v.optional(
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
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformTransformIdUpdate = os
  .route({
    method: 'POST',
    path: '/_transform/{transform_id}/_update',
    tags: ['transform'],
    summary: 'Update a transform',
    description:
      'Updates certain properties of a transform.\n\nAll updated properties except `description` do not take effect until after the transform starts the next checkpoint,\nthus there is data consistency in each checkpoint. To use this API, you must have `read` and `view_index_metadata`\nprivileges for the source indices. You must also have `index` and `read` privileges for the destination index. When\nElasticsearch security features are enabled, the transform remembers which roles the user who updated it had at the\ntime of update and runs with those privileges.\n\n## Required authorization\n\n* Index privileges: `read`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      transform_id: TypesIdSchema,
      defer_validation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      dest: v.optional(
        v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Free text description of the transform.')),
      ),
      frequency: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
      ),
      _meta: v.optional(
        v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
      ),
      source: v.optional(
        v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
      ),
      settings: v.optional(
        v.pipe(TransformTypesSettingsSchema, v.description('Defines optional transform settings.')),
      ),
      sync: v.optional(
        v.pipe(
          TransformTypesSyncContainerSchema,
          v.description('Defines the properties transforms require to run continuously.'),
        ),
      ),
      retention_policy: v.optional(
        v.pipe(
          v.union([TransformTypesRetentionPolicyContainerSchema, v.nullable(v.string())]),
          v.description(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      authorization: v.optional(MlTypesTransformAuthorizationSchema),
      create_time: v.number(),
      description: v.optional(v.string()),
      dest: TransformTypesDestinationSchema,
      frequency: v.optional(TypesDurationSchema),
      id: TypesIdSchema,
      latest: v.optional(TransformTypesLatestSchema),
      pivot: v.optional(TransformTypesPivotSchema),
      retention_policy: v.optional(TransformTypesRetentionPolicyContainerSchema),
      settings: TransformTypesSettingsSchema,
      source: GlobalReindexSourceSchema,
      sync: v.optional(TransformTypesSyncContainerSchema),
      version: TypesVersionStringSchema,
      _meta: v.optional(TypesMetadataSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransformUpgrade = os
  .route({
    method: 'POST',
    path: '/_transform/_upgrade',
    tags: ['transform'],
    summary: 'Upgrade all transforms',
    description:
      'Transforms are compatible across minor versions and between supported major versions.\nHowever, over time, the format of transform configuration information may change.\nThis API identifies transforms that have a legacy configuration format and upgrades them to the latest version.\nIt also cleans up the internal data structures that store the transform state and checkpoints.\nThe upgrade does not affect the source and destination indices.\nThe upgrade also does not affect the roles that transforms use when Elasticsearch security features are enabled; the role used to read source data and write to the destination index remains unchanged.\n\nIf a transform upgrade step fails, the upgrade stops and an error is returned about the underlying issue.\nResolve the issue then re-run the process again.\nA summary is returned when the upgrade is finished.\n\nTo ensure continuous transforms remain running during a major version upgrade of the cluster – for example, from 7.16 to 8.0 – it is recommended to upgrade transforms before upgrading the cluster.\nYou may want to perform a recent cluster backup prior to the upgrade.\n\n## Required authorization\n\n* Cluster privileges: `manage_transform`\n',
  })
  .input(
    v.object({
      dry_run: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      needs_update: v.pipe(
        v.number(),
        v.description('The number of transforms that need to be upgraded.'),
      ),
      no_action: v.pipe(
        v.number(),
        v.description('The number of transforms that don’t require upgrading.'),
      ),
      updated: v.pipe(
        v.number(),
        v.description('The number of transforms that have been upgraded.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
