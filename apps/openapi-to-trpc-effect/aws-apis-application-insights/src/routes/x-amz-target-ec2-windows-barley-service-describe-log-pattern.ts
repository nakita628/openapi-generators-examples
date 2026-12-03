import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLogPatternRequestSchema, DescribeLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLogPatternRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLogPatternResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
