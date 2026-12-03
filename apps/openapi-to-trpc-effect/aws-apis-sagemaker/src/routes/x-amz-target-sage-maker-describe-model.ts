import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeModelInputSchema, DescribeModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelRouter = t.router({
  postXAmzTargetSageMakerDescribeModel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
