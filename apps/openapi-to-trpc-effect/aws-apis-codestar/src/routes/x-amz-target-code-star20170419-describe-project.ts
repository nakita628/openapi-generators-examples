import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProjectRequestSchema, DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DescribeProjectRouter = t.router({
  postXAmzTargetCodeStar20170419DescribeProject: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
