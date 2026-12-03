import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        actions: z
          .array(IndicesUpdateAliasesActionSchema)
          .meta({ description: 'Actions to perform.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliasesName: t.procedure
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
  postAliasesName: t.procedure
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
})
