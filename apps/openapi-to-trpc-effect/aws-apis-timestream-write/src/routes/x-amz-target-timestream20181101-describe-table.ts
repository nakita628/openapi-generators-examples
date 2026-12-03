import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTableRequestSchema, DescribeTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeTableRouter = t.router({
  postXAmzTargetTimestream20181101DescribeTable: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTableRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
