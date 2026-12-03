import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetMLTaskRunsResponseSchema,
  HashStringSchema,
  TaskRunFilterCriteriaSchema,
  TaskRunSortCriteriaSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetMLTaskRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetMLTaskRuns',
    description:
      "<p>Gets a list of runs for a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can get a sortable, filterable list of machine learning task runs by calling <code>GetMLTaskRuns</code> with their parent transform's <code>TransformID</code> and other optional parameters as documented in this section.</p> <p>This operation returns a list of historic runs and must be paginated.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TransformId: z.intersection(
        HashStringSchema,
        z.any().meta({ description: 'The unique identifier of the machine learning transform.' }),
      ),
      Filter: z
        .intersection(
          TaskRunFilterCriteriaSchema,
          z
            .any()
            .meta({
              description:
                'The filter criteria, in the <code>TaskRunFilterCriteria</code> structure, for the task run.',
            }),
        )
        .exactOptional(),
      Sort: z
        .intersection(
          TaskRunSortCriteriaSchema,
          z
            .any()
            .meta({
              description:
                'The sorting criteria, in the <code>TaskRunSortCriteria</code> structure, for the task run.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetMLTaskRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
