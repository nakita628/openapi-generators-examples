import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeContextRequestSchema, DescribeContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeContextRouter = t.router({
  postXAmzTargetSageMakerDescribeContext: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeContextRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
