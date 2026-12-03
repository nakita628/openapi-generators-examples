import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeServiceRequestSchema, DescribeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeServiceRouter = t.router({
  postXAmzTargetAppRunnerDescribeService: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
