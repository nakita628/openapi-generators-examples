import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSchemaRequestSchema, DescribeSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSchema: t.procedure
    .input(DescribeSchemaRequestSchema)
    .output(DescribeSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
