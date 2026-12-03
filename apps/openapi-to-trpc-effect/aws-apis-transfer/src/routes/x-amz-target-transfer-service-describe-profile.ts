import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProfileRequestSchema, DescribeProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeProfileRouter = t.router({
  postXAmzTargetTransferServiceDescribeProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
