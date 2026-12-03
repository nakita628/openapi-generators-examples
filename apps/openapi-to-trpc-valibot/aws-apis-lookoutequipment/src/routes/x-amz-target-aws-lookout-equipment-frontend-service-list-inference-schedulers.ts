import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InferenceSchedulerIdentifierSchema,
  InferenceSchedulerStatusSchema,
  ListInferenceSchedulersResponseSchema,
  ModelNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulers: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          InferenceSchedulerNameBeginsWith: v.intersect([
            InferenceSchedulerIdentifierSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the inference schedulers to be listed. '),
            ),
          ]),
          ModelName: v.intersect([
            ModelNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the ML model used by the inference scheduler to be listed. ',
              ),
            ),
          ]),
          Status: v.intersect([
            InferenceSchedulerStatusSchema,
            v.pipe(
              v.any(),
              v.description('Specifies the current status of the inference schedulers to list.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListInferenceSchedulersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
