import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUpgrade: t.procedure
    .input(
      z.object({
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        only_ancient_segments: z
          .boolean()
          .meta({
            description:
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
          })
          .exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          upgraded_indices: z
            .record(z.string(), IndicesCommonUpgradeVersionStatusSchema)
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
