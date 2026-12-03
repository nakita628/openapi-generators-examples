import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubmitContainerStateChangeRequestSchema,
  SubmitContainerStateChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChangeRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChange: t.procedure
      .input(Schema.toStandardSchemaV1(SubmitContainerStateChangeRequestSchema))
      .output(Schema.toStandardSchemaV1(SubmitContainerStateChangeResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
