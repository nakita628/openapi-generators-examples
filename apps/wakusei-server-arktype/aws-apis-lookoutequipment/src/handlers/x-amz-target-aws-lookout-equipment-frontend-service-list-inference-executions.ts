import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InferenceExecutionStatusSchema,
  InferenceSchedulerIdentifierSchema,
  ListInferenceExecutionsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions',
    description:
      ' Lists all inference executions that have been performed by the specified inference scheduler. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
        type('unknown').describe(
          'The name of the inference scheduler for the inference execution listed. ',
        ),
      ),
      'DataStartTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
        ),
      ),
      'DataEndTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
        ),
      ),
      'Status?': type(InferenceExecutionStatusSchema).and(
        type('unknown').describe('The status of the inference execution. '),
      ),
    }),
  )
  .output(ListInferenceExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
