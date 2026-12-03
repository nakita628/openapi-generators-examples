import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Status: v.optional(
        v.intersect([
          ModelStatusSchema,
          v.pipe(v.any(), v.description('The status of the ML model. ')),
        ]),
      ),
      ModelNameBeginsWith: v.optional(
        v.intersect([
          ModelNameSchema,
          v.pipe(
            v.any(),
            v.description('The beginning of the name of the ML models being listed. '),
          ),
        ]),
      ),
      DatasetNameBeginsWith: v.optional(
        v.intersect([
          DatasetNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The beginning of the name of the dataset of the ML models to be listed. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
