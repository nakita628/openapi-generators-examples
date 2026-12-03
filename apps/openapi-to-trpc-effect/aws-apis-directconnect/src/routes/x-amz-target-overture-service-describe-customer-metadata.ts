import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCustomerMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeCustomerMetadataRouter = t.router({
  postXAmzTargetOvertureServiceDescribeCustomerMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeCustomerMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
