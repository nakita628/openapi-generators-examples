import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTableInputSchema, DescribeTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeTableRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeTable: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTableInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
