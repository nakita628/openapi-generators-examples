import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAutoMLJobV2RequestSchema, DescribeAutoMLJobV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAutoMLJobV2Router = t.router({
  postXAmzTargetSageMakerDescribeAutoMLJobV2: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAutoMLJobV2RequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAutoMLJobV2ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
