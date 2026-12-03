import { os } from '@orpc/server'
import { DeleteDatasetRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteDataset',
    description:
      '<p>Deletes an Amazon Forecast dataset that was created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation. You can only delete datasets that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation.</p> <note> <p>Forecast does not automatically update any dataset groups that contain the deleted dataset. In order to update the dataset group, use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation, omitting the deleted dataset\'s ARN.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteDatasetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
