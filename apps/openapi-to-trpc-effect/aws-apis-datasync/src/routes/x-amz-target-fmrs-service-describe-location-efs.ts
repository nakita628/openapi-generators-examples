import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLocationEfsRequestSchema, DescribeLocationEfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationEfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationEfs: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationEfsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationEfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
