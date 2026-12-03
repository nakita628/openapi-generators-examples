import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHapgRequestSchema, DescribeHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeHapg: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHapgRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHapgResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
