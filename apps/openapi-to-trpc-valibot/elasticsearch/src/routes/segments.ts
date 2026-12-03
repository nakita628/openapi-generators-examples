import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesSegmentsIndexSegmentSchema,
  TypesExpandWildcardsSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_auto_calibration: v.optional(v.boolean(), false),
        vector_formats: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        indices: v.record(v.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
