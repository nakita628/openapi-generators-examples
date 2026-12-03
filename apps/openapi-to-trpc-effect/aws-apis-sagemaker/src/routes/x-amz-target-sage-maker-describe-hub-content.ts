import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHubContentRequestSchema, DescribeHubContentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHubContentRouter = t.router({
  postXAmzTargetSageMakerDescribeHubContent: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHubContentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHubContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
