import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InferenceSchedulerName: v.intersect([
        InferenceSchedulerIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The name of the inference scheduler for the inference events listed. '),
        ),
      ]),
      IntervalStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
          ),
        ),
      ]),
      IntervalEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns all the inference events with an end start time equal to or greater than less than the end time given',
          ),
        ),
      ]),
    }),
  )
  .output(ListInferenceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
