import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAlgorithmInputSchema, DescribeAlgorithmOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAlgorithmRouter = t.router({
  postXAmzTargetSageMakerDescribeAlgorithm: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAlgorithmInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeAlgorithmOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
