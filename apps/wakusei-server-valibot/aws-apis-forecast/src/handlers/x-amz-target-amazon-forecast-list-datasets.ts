import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDatasetsResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastListDatasets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.ListDatasets',
    description:
      'Returns a list of datasets created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation. For each dataset, a summary of its properties, including its Amazon Resource Name (ARN), is returned. To retrieve the complete set of properties, use the ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
