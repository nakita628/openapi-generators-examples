import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEvaluationInputSchema, CreateEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212CreateEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEvaluationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEvaluationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
