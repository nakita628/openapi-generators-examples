import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InferenceSchedulerNameBeginsWith: z
          .intersection(
            InferenceSchedulerIdentifierSchema,
            z
              .any()
              .meta({
                description: 'The beginning of the name of the inference schedulers to be listed. ',
              }),
          )
          .exactOptional(),
        ModelName: z
          .intersection(
            ModelNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the ML model used by the inference scheduler to be listed. ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            InferenceSchedulerStatusSchema,
            z
              .any()
              .meta({
                description: 'Specifies the current status of the inference schedulers to list.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceSchedulersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
