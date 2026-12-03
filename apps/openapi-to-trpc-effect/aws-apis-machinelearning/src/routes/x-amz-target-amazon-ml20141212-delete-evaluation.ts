import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEvaluationInputSchema, DeleteEvaluationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteEvaluationRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEvaluationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteEvaluationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
