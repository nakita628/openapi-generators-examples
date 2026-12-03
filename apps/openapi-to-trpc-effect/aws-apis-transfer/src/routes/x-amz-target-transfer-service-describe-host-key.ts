import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHostKeyRequestSchema, DescribeHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeHostKeyRouter = t.router({
  postXAmzTargetTransferServiceDescribeHostKey: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHostKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHostKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
