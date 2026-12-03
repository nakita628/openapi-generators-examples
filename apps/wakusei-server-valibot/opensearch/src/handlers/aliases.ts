import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonNameSchema,
  CommonQueryDslQueryContainerSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  IndicesUpdateAliasesActionSchema,
} from '../components'

export const postAliases = os
  .route({ method: 'POST', path: '/_aliases', description: 'Updates index aliases.' })
  .input(
    v.object({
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
      actions: v.optional(
        v.pipe(v.array(IndicesUpdateAliasesActionSchema), v.description('Actions to perform.')),
      ),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasesName = os
  .route({ method: 'POST', path: '/_aliases/{name}', description: 'Creates or updates an alias.' })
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
      alias: v.optional(v.string()),
      filter: v.optional(CommonQueryDslQueryContainerSchema),
      index: v.optional(v.string()),
      index_routing: v.optional(CommonRoutingSchema),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          ),
        ),
      ),
      routing: v.optional(CommonRoutingSchema),
      search_routing: v.optional(CommonRoutingSchema),
      is_hidden: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      ),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasesName = os
  .route({ method: 'PUT', path: '/_aliases/{name}', description: 'Creates or updates an alias.' })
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
      alias: v.optional(v.string()),
      filter: v.optional(CommonQueryDslQueryContainerSchema),
      index: v.optional(v.string()),
      index_routing: v.optional(CommonRoutingSchema),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          ),
        ),
      ),
      routing: v.optional(CommonRoutingSchema),
      search_routing: v.optional(CommonRoutingSchema),
      is_hidden: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      ),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
