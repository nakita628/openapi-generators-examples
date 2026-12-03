import { os } from '@orpc/server'
import {
  DistributeDatasetEntriesRequestSchema,
  DistributeDatasetEntriesResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceDistributeDatasetEntries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
    description:
      "<p>Distributes the entries (images) in a training dataset across the training dataset and the test dataset for a project. <code>DistributeDatasetEntries</code> moves 20% of the training dataset images to the test dataset. An entry is a JSON Line that describes an image. </p> <p>You supply the Amazon Resource Names (ARN) of a project's training dataset and test dataset. The training dataset must contain the images that you want to split. The test dataset must be empty. The datasets must belong to the same project. To create training and test datasets for a project, call <a>CreateDataset</a>.</p> <p>Distributing a dataset takes a while to complete. To check the status call <code>DescribeDataset</code>. The operation is complete when the <code>Status</code> field for the training dataset and the test dataset is <code>UPDATE_COMPLETE</code>. If the dataset split fails, the value of <code>Status</code> is <code>UPDATE_FAILED</code>.</p> <p>This operation requires permissions to perform the <code>rekognition:DistributeDatasetEntries</code> action.</p>",
    successDescription: 'Success',
  })
  .input(DistributeDatasetEntriesRequestSchema)
  .output(DistributeDatasetEntriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
