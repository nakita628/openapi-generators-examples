import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAddressRequestSchema, DescribeAddressResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAddressResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
