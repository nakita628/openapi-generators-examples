import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeResourceRequestSchema, DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeResource: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
