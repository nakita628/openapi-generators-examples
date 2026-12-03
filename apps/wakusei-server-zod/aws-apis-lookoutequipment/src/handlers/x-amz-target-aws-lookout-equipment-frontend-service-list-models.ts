import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Status: z
        .intersection(
          ModelStatusSchema,
          z.any().meta({ description: 'The status of the ML model. ' }),
        )
        .exactOptional(),
      ModelNameBeginsWith: z
        .intersection(
          ModelNameSchema,
          z
            .any()
            .meta({ description: 'The beginning of the name of the ML models being listed. ' }),
        )
        .exactOptional(),
      DatasetNameBeginsWith: z
        .intersection(
          DatasetNameSchema,
          z
            .any()
            .meta({
              description:
                'The beginning of the name of the dataset of the ML models to be listed. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
