import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListDatasetsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListDatasets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListDatasets',
    description:
      'Returns the list of datasets contained in the given dataset group. The response provides the properties for each dataset, including the Amazon Resource Name (ARN). For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'datasetGroupArn?': type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
        ),
      ),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
