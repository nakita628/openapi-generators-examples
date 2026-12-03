import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InferenceSchedulerName: z.intersection(
        InferenceSchedulerIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The name of the inference scheduler for the inference execution listed. ',
          }),
      ),
      DataStartTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
            }),
        )
        .exactOptional(),
      DataEndTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          InferenceExecutionStatusSchema,
          z.any().meta({ description: 'The status of the inference execution. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListInferenceExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
