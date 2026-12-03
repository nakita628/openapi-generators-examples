import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InferenceSchedulerName: z.intersection(
        InferenceSchedulerIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The name of the inference scheduler for the inference events listed. ',
          }),
      ),
      IntervalStartTime: z.intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
          }),
      ),
      IntervalEndTime: z.intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Returns all the inference events with an end start time equal to or greater than less than the end time given',
          }),
      ),
    }),
  )
  .output(ListInferenceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
