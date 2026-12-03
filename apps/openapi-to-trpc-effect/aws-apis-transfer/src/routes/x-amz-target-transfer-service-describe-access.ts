import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAccessRequestSchema, DescribeAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeAccessRouter = t.router({
  postXAmzTargetTransferServiceDescribeAccess: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccessRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
