import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTagsRequestSchema, DescribeTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeTags: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTagsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
