import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeActionRequestSchema, DescribeActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeActionRouter = t.router({
  postXAmzTargetSageMakerDescribeAction: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeActionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
