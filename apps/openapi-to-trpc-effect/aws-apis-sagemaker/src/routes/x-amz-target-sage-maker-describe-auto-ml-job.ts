import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAutoMLJobRequestSchema, DescribeAutoMLJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerDescribeAutoMLJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAutoMLJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAutoMLJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
