import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeGlobalTableInputSchema, DescribeGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeGlobalTable: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGlobalTableInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGlobalTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
