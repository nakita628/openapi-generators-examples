import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartConfigRulesEvaluationRequestSchema,
  StartConfigRulesEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartConfigRulesEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(StartConfigRulesEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartConfigRulesEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
