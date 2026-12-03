import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeRecommendationExportJobsResponseSchema,
  JobFiltersSchema,
  JobIdsSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
    description:
      '<p>Describes recommendation export jobs created in the last seven days.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations. Then use the <a>DescribeRecommendationExportJobs</a> action to view your export jobs.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      jobIds: v.optional(
        v.intersect([
          JobIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
            ),
          ),
        ]),
      ),
      filters: v.optional(
        v.intersect([
          JobFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects to specify a filter that returns a more specific list of export jobs.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeRecommendationExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
