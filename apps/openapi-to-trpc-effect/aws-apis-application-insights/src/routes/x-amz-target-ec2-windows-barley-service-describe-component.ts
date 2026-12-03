import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeComponentRequestSchema, DescribeComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
