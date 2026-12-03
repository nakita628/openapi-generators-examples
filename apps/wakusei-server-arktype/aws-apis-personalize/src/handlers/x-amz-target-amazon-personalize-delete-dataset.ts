import { os } from '@orpc/server'
import { DeleteDatasetRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteDataset',
    description:
      'Deletes a dataset. You can\'t delete a dataset if an associated <code>DatasetImportJob</code> or <code>SolutionVersion</code> is in the CREATE PENDING or IN PROGRESS state. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    successDescription: 'Success',
  })
  .input(DeleteDatasetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
