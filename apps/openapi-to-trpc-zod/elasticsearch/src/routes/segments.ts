import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesSegmentsIndexSegmentSchema,
  TypesExpandWildcardsSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_auto_calibration: z.boolean().default(false).exactOptional(),
        vector_formats: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
