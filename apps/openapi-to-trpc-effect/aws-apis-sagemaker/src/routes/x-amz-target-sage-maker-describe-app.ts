import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAppRequestSchema, DescribeAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAppRouter = t.router({
  postXAmzTargetSageMakerDescribeApp: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAppRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
