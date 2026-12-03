import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonBatchSizeSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIndexNameSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  CommonWaitForActiveShardsSchema,
  CoreBulkBulkResponseSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

export const postBulk = os
  .route({
    method: 'POST',
    path: '/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      index: v.optional(CommonIndexNameSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(CommonRefreshSchema),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(CommonRoutingSchema),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description("Default document type for items which don't provide one."),
        ),
      ),
      wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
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
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBulk = os
  .route({
    method: 'PUT',
    path: '/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      index: v.optional(CommonIndexNameSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(CommonRefreshSchema),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(CommonRoutingSchema),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description("Default document type for items which don't provide one."),
        ),
      ),
      wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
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
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkStream = os
  .route({
    method: 'POST',
    path: '/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      batch_interval: v.optional(CommonDurationSchema),
      batch_size: v.optional(CommonBatchSizeSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(CommonRefreshSchema),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(CommonStringOrStringArraySchema),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description("Default document type for items which don't provide one."),
        ),
      ),
      wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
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
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBulkStream = os
  .route({
    method: 'PUT',
    path: '/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
  .input(
    v.object({
      _source: v.optional(CoreSearchSourceConfigParamSchema),
      _source_excludes: v.optional(CommonFieldsSchema),
      _source_includes: v.optional(CommonFieldsSchema),
      batch_interval: v.optional(CommonDurationSchema),
      batch_size: v.optional(CommonBatchSizeSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(CommonRefreshSchema),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(CommonStringOrStringArraySchema),
      timeout: v.optional(CommonDurationSchema),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description("Default document type for items which don't provide one."),
        ),
      ),
      wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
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
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
