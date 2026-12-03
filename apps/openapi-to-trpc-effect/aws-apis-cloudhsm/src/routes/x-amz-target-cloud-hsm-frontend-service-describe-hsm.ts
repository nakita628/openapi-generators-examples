import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHsmRequestSchema, DescribeHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeHsm: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHsmRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHsmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
