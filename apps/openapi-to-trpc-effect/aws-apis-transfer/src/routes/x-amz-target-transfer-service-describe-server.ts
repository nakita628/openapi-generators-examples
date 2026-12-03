import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeServerRequestSchema, DescribeServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeServerRouter = t.router({
  postXAmzTargetTransferServiceDescribeServer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeServerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
