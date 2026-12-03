import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorkforceRequestSchema, DescribeWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeWorkforceRouter = t.router({
  postXAmzTargetSageMakerDescribeWorkforce: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkforceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkforceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
