import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExclusionsRequestSchema, DescribeExclusionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeExclusionsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeExclusions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExclusionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExclusionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
