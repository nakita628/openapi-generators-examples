import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeTagsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeTags: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
