import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeLocationNfsRequestSchema, DescribeLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationNfs: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationNfsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationNfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
