import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const aliasRouter = t.router({
  getAlias: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAlias: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAliasName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
