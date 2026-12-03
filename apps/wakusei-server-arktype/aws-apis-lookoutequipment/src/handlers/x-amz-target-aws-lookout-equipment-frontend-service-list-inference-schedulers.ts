import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'InferenceSchedulerNameBeginsWith?': type(InferenceSchedulerIdentifierSchema).and(
        type('unknown').describe(
          'The beginning of the name of the inference schedulers to be listed. ',
        ),
      ),
      'ModelName?': type(ModelNameSchema).and(
        type('unknown').describe(
          'The name of the ML model used by the inference scheduler to be listed. ',
        ),
      ),
      'Status?': type(InferenceSchedulerStatusSchema).and(
        type('unknown').describe(
          'Specifies the current status of the inference schedulers to list.',
        ),
      ),
    }),
  )
  .output(ListInferenceSchedulersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
