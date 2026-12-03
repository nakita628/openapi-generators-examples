import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonQueryDslQueryContainerSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  IndicesGetAliasIndexAliasesSchema,
} from '../components'

export const getAlias = os
  .route({ method: 'GET', path: '/_alias', description: 'Returns an alias.' })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlias = os
  .route({ method: 'PUT', path: '/_alias', description: 'Creates or updates an alias.' })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      alias: z.string().exactOptional(),
      filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      index: z.string().exactOptional(),
      index_routing: CommonRoutingSchema.exactOptional(),
      is_write_index: z
        .boolean()
        .meta({
          description:
            "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
        })
        .exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      search_routing: CommonRoutingSchema.exactOptional(),
      is_hidden: z
        .boolean()
        .default(false)
        .meta({ description: 'If `true`, the alias will be hidden`.' })
        .exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasName = os
  .route({ method: 'GET', path: '/_alias/{name}', description: 'Returns an alias.' })
  .input(
    z.object({
      name: CommonNamesSchema,
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasName = os
  .route({ method: 'POST', path: '/_alias/{name}', description: 'Creates or updates an alias.' })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      alias: z.string().exactOptional(),
      filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      index: z.string().exactOptional(),
      index_routing: CommonRoutingSchema.exactOptional(),
      is_write_index: z
        .boolean()
        .meta({
          description:
            "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
        })
        .exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      search_routing: CommonRoutingSchema.exactOptional(),
      is_hidden: z
        .boolean()
        .default(false)
        .meta({ description: 'If `true`, the alias will be hidden`.' })
        .exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasName = os
  .route({ method: 'PUT', path: '/_alias/{name}', description: 'Creates or updates an alias.' })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      alias: z.string().exactOptional(),
      filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      index: z.string().exactOptional(),
      index_routing: CommonRoutingSchema.exactOptional(),
      is_write_index: z
        .boolean()
        .meta({
          description:
            "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
        })
        .exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      search_routing: CommonRoutingSchema.exactOptional(),
      is_hidden: z
        .boolean()
        .default(false)
        .meta({ description: 'If `true`, the alias will be hidden`.' })
        .exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
