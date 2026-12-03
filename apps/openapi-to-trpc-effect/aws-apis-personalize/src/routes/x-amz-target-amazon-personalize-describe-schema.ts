import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSchemaRequestSchema, DescribeSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSchema: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSchemaRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
