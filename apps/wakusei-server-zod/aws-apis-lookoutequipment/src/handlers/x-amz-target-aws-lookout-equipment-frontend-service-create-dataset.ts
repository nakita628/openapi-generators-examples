import { os } from '@orpc/server'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
    description:
      'Creates a container for a collection of data being ingested for analysis. The dataset contains the metadata describing where the data is and what the data actually looks like. In other words, it contains the location of the data source, the data schema, and other information. A dataset also contains any tags associated with the ingested data. ',
    successDescription: 'Success',
  })
  .input(CreateDatasetRequestSchema)
  .output(CreateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
