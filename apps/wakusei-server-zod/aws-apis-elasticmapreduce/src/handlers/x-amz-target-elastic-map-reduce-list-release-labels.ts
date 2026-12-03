import { os } from '@orpc/server'
import * as z from 'zod'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

export const postXAmzTargetElasticMapReduceListReleaseLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    description: 'Retrieves release labels of EMR services in the region where the API is called.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ReleaseLabelFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListReleaseLabelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
