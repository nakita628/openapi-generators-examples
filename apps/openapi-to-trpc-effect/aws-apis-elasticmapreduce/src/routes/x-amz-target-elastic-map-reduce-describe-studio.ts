import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStudioInputSchema, DescribeStudioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeStudioRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeStudio: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStudioInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStudioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
