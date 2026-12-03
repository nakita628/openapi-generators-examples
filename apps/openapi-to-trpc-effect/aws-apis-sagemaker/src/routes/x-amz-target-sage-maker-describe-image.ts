import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeImageRequestSchema, DescribeImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeImageRouter = t.router({
  postXAmzTargetSageMakerDescribeImage: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeImageRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
