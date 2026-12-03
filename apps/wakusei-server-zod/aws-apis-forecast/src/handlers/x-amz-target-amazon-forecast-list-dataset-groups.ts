import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDatasetGroupsResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastListDatasetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.ListDatasetGroups',
    description:
      'Returns a list of dataset groups created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation. For each dataset group, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the dataset group ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDatasetGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
