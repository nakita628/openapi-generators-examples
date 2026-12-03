import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const aliasesRouter = t.router({
  postAliases: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        actions: v.optional(
          v.pipe(v.array(IndicesUpdateAliasesActionSchema), v.description('Actions to perform.')),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliasesName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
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
        is_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, the alias will be hidden`.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
