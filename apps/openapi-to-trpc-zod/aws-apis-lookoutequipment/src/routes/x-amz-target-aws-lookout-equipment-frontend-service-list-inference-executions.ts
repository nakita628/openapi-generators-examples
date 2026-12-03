import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InferenceExecutionStatusSchema,
  InferenceSchedulerIdentifierSchema,
  ListInferenceExecutionsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InferenceSchedulerName: z.intersection(
          InferenceSchedulerIdentifierSchema,
          z
            .any()
            .meta({
              description:
                'The name of the inference scheduler for the inference execution listed. ',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
