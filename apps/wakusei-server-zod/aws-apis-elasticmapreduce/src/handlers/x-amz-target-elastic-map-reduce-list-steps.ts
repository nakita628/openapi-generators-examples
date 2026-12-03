import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterIdSchema,
  ListStepsOutputSchema,
  StepStateListSchema,
  XmlStringListSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceListSteps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListSteps',
    description:
      'Provides a list of steps for the cluster in reverse order unless you specify <code>stepIds</code> with the request or filter by <code>StepStates</code>. You can specify a maximum of 10 <code>stepIDs</code>. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a <code>Marker</code>, which is a pagination token that indicates the next set of steps to retrieve.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Marker: z.string().exactOptional(),
      ClusterId: z.intersection(
        ClusterIdSchema,
        z.any().meta({ description: 'The identifier of the cluster for which to list the steps.' }),
      ),
      StepStates: z
        .intersection(
          StepStateListSchema,
          z
            .any()
            .meta({ description: 'The filter to limit the step list based on certain states.' }),
        )
        .exactOptional(),
      StepIds: z
        .intersection(
          XmlStringListSchema,
          z
            .any()
            .meta({
              description:
                'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListStepsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
