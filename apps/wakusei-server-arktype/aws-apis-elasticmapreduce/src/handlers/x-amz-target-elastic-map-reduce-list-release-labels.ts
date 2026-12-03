import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

export const postXAmzTargetElasticMapReduceListReleaseLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
    description: 'Retrieves release labels of EMR services in the region where the API is called.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ReleaseLabelFilterSchema).and(
        type('unknown').describe(
          'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
        ),
      ),
    }),
  )
  .output(ListReleaseLabelsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
