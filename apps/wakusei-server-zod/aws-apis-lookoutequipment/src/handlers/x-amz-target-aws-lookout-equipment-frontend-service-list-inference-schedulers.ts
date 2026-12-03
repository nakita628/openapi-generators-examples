import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerStatusSchema,
  ListInferenceSchedulersResponseSchema,
  ModelNameSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    description:
      'Retrieves a list of all inference schedulers currently available for your account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InferenceSchedulerNameBeginsWith: z
        .intersection(
          InferenceSchedulerIdentifierSchema,
          z
            .any()
            .meta({
              description: 'The beginning of the name of the inference schedulers to be listed. ',
            }),
        )
        .exactOptional(),
      ModelName: z
        .intersection(
          ModelNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the ML model used by the inference scheduler to be listed. ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          InferenceSchedulerStatusSchema,
          z
            .any()
            .meta({
              description: 'Specifies the current status of the inference schedulers to list.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListInferenceSchedulersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
