import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTagsInputSchema, DescribeTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DescribeTagsRouter = t.router({
  postXAmzTargetAmazonML20141212DescribeTags: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTagsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeTagsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
