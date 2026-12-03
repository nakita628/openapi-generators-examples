import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCacheClear: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fielddata: v.optional(v.boolean()),
        fields: v.optional(CommonFieldsSchema),
        file: v.optional(v.boolean(), false),
        ignore_unavailable: v.optional(v.boolean()),
        index: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
            ),
          ),
        ),
        query: v.optional(v.boolean()),
        request: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
