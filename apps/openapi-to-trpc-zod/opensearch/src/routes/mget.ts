import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonFieldsSchema,
  CommonIdsSchema,
  CommonRefreshSchema,
  CommonStringOrStringArraySchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

const t = initTRPC.create()

export const mgetRouter = t.router({
  getMget: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.boolean().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
