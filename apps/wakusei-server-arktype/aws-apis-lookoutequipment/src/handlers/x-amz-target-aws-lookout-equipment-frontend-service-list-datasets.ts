import { os } from '@orpc/server'
import { type } from 'arktype'
import { DatasetNameSchema, ListDatasetsResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
    description:
      'Lists all datasets currently available in your account, filtering on the dataset name. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
        type('unknown').describe('The beginning of the name of the datasets to be listed. '),
      ),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
