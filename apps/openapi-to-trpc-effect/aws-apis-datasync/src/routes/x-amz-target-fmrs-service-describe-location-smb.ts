import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLocationSmbRequestSchema, DescribeLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationSmb: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationSmbRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationSmbResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
