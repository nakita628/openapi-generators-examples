import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonUpgradeVersionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const upgradeRouter = t.router({
  getUpgrade: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUpgrade: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        only_ancient_segments: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonShardsOperationResponseBaseSchema,
        v.partial(
          v.object({
            upgraded_indices: v.record(v.string(), IndicesCommonUpgradeVersionStatusSchema),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
