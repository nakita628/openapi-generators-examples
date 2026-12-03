import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InferenceSchedulerName: v.intersect([
          InferenceSchedulerIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the inference scheduler for the inference execution listed. ',
            ),
          ),
        ]),
        DataStartTimeAfter: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
              ),
            ),
          ]),
        ),
        DataEndTimeBefore: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
              ),
            ),
          ]),
        ),
        Status: v.optional(
          v.intersect([
            InferenceExecutionStatusSchema,
            v.pipe(v.any(), v.description('The status of the inference execution. ')),
          ]),
        ),
      }),
    )
    .output(ListInferenceExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
