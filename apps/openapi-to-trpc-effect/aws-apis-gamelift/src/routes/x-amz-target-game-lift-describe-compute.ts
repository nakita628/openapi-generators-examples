import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeComputeInputSchema, DescribeComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeComputeRouter = t.router({
  postXAmzTargetGameLiftDescribeCompute: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeComputeInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeComputeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
