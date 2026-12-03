import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEvaluationInputSchema, UpdateEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEvaluationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEvaluationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
