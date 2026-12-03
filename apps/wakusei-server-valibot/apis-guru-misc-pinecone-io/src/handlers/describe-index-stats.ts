import { os } from '@orpc/server'
import { DescribeIndexStatsRequestSchema, DescribeIndexStatsResponseSchema } from '../components'

export const postDescribeIndexStats = os
  .route({
    method: 'POST',
    path: '/describe_index_stats',
    tags: ['Vector Operations'],
    summary: 'Describe Index Stats',
    description:
      "The `DescribeIndexStats` operation returns statistics about the index's contents, including the vector count per namespace and the number of dimensions.",
    successDescription: 'A successful response',
  })
  .input(DescribeIndexStatsRequestSchema)
  .output(DescribeIndexStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
