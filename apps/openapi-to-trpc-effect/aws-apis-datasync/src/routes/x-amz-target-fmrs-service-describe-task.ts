import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTaskRequestSchema, DescribeTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeTaskRouter = t.router({
  postXAmzTargetFmrsServiceDescribeTask: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
