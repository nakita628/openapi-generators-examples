import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeKeyRequestSchema, DescribeKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDescribeKeyRouter = t.router({
  postXAmzTargetTrentServiceDescribeKey: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
