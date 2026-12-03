import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

export const postXAmzTargetElasticMapReduceListReleaseLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    description: 'Retrieves release labels of EMR services in the region where the API is called.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ReleaseLabelFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListReleaseLabelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
