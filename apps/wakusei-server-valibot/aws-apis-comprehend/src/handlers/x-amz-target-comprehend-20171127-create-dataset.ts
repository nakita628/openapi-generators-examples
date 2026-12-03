import { os } from '@orpc/server'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127CreateDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.CreateDataset',
    description:
      'Creates a dataset to upload training or test data for a model associated with a flywheel. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateDatasetRequestSchema)
  .output(CreateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
