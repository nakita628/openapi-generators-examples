import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubmitTaskStateChangeRequestSchema,
  SubmitTaskStateChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChange: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitTaskStateChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(SubmitTaskStateChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
