import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InferenceSchedulerIdentifierSchema,
  ListInferenceEventsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
