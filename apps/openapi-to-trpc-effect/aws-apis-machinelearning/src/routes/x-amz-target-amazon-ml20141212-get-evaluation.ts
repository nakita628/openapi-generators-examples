import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEvaluationInputSchema, GetEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212GetEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(GetEvaluationInputSchema))
    .output(Schema.toStandardSchemaV1(GetEvaluationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
