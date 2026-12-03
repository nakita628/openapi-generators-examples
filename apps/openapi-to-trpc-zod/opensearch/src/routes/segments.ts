import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesSegmentsIndexSegmentSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: CommonShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
