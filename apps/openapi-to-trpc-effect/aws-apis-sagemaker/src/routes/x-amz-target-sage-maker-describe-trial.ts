import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTrialRequestSchema, DescribeTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrialRouter = t.router({
  postXAmzTargetSageMakerDescribeTrial: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrialRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
