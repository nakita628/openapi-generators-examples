import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSpaceRequestSchema, DescribeSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeSpaceRouter = t.router({
  postXAmzTargetSageMakerDescribeSpace: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSpaceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSpaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
