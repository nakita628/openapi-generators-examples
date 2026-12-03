import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHumanTaskUiRequestSchema, DescribeHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerDescribeHumanTaskUi: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHumanTaskUiRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHumanTaskUiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
