import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeModelCardRequestSchema, DescribeModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelCardRouter = t.router({
  postXAmzTargetSageMakerDescribeModelCard: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelCardRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
