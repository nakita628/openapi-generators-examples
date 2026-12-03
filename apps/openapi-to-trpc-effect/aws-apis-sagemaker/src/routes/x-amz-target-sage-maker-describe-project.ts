import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProjectInputSchema, DescribeProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeProjectRouter = t.router({
  postXAmzTargetSageMakerDescribeProject: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProjectInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProjectOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
