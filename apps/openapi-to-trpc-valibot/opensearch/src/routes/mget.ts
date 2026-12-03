import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(CommonIdsSchema),
      }),
    )
    .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMget: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(v.boolean()),
        refresh: v.optional(CommonRefreshSchema),
        routing: v.optional(CommonStringOrStringArraySchema),
        stored_fields: v.optional(CommonFieldsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        docs: v.optional(
          v.pipe(
            v.array(CoreMgetOperationSchema),
            v.description(
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
            ),
          ),
        ),
        ids: v.optional(CommonIdsSchema),
      }),
    )
    .output(v.object({ docs: v.array(CoreMgetResponseItemSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
