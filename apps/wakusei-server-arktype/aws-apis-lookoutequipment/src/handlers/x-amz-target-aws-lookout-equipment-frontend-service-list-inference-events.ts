import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InferenceSchedulerIdentifierSchema,
  ListInferenceEventsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
    description:
      ' Lists all inference events that have been found for the specified inference scheduler. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
        type('unknown').describe(
          'The name of the inference scheduler for the inference events listed. ',
        ),
      ),
      IntervalStartTime: type(TimestampSchema).and(
        type('unknown').describe(
          ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
        ),
      ),
      IntervalEndTime: type(TimestampSchema).and(
        type('unknown').describe(
          'Returns all the inference events with an end start time equal to or greater than less than the end time given',
        ),
      ),
    }),
  )
  .output(ListInferenceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
