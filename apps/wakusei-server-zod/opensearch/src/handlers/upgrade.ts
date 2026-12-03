import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonUpgradeVersionStatusSchema,
} from '../components'

export const getUpgrade = os
  .route({
    method: 'GET',
    path: '/_upgrade',
    description: 'The `_upgrade` API is no longer useful and will be removed.',
  })
  .input(
    z.object({
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IndicesCommonIndexGetUpgradeStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUpgrade = os
  .route({
    method: 'POST',
    path: '/_upgrade',
    description: 'The `_upgrade` API is no longer useful and will be removed.',
  })
  .input(
    z.object({
      allow_no_indices: z
        .stringbool()
        .meta({
          description:
            'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
        })
        .exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z
        .stringbool()
        .meta({
          description:
            'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
        })
        .exactOptional(),
      only_ancient_segments: z
        .stringbool()
        .meta({
          description:
            'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
        })
        .exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
