import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesSegmentsIndexSegmentSchema,
  TypesExpandWildcardsSchema,
  TypesShardStatisticsSchema,
} from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/_segments',
    tags: ['indices'],
    summary: 'Get index segments',
    description:
      "Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_auto_calibration: z.stringbool().default(false).exactOptional(),
      vector_formats: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
      _shards: TypesShardStatisticsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
