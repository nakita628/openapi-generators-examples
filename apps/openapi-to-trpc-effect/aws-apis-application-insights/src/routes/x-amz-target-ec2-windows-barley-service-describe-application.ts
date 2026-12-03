import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
