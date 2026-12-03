import { os } from '@orpc/server'
import { DeleteDatasetRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
    description:
      " Deletes a dataset and associated artifacts. The operation will check to see if any inference scheduler or data ingestion job is currently using the dataset, and if there isn't, the dataset, its metadata, and any associated data stored in S3 will be deleted. This does not affect any models that used this dataset for training and evaluation, but does prevent it from being used in the future. ",
    successDescription: 'Success',
  })
  .input(DeleteDatasetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
