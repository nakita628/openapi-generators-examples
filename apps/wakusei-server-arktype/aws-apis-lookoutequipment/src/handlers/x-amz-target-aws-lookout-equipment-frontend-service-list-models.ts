import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DatasetNameSchema,
  ListModelsResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListModels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
    description:
      'Generates a list of all models in the account, including model name and ARN, dataset, and status. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Status?': type(ModelStatusSchema).and(
        type('unknown').describe('The status of the ML model. '),
      ),
      'ModelNameBeginsWith?': type(ModelNameSchema).and(
        type('unknown').describe('The beginning of the name of the ML models being listed. '),
      ),
      'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
        type('unknown').describe(
          'The beginning of the name of the dataset of the ML models to be listed. ',
        ),
      ),
    }),
  )
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
