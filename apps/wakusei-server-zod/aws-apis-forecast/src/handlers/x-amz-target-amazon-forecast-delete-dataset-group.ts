import { os } from '@orpc/server'
import { DeleteDatasetGroupRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteDatasetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
    description:
      '<p>Deletes a dataset group created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation. You can only delete dataset groups that have a status of <code>ACTIVE</code>, <code>CREATE_FAILED</code>, or <code>UPDATE_FAILED</code>. To get the status, use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation.</p> <p>This operation deletes only the dataset group, not the datasets in the group.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDatasetGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
