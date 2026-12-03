import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EvaluateExpressionInputSchema, EvaluateExpressionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineEvaluateExpressionRouter = t.router({
  postXAmzTargetDataPipelineEvaluateExpression: t.procedure
    .input(Schema.toStandardSchemaV1(EvaluateExpressionInputSchema))
    .output(Schema.toStandardSchemaV1(EvaluateExpressionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
