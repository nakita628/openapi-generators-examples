import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesSegmentsIndexSegmentSchema,
} from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/_segments',
    description: 'Provides low-level information about segments in a Lucene index.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      verbose: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
