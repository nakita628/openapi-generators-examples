import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InferenceSchedulerIdentifierSchema,
  ListInferenceEventsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
