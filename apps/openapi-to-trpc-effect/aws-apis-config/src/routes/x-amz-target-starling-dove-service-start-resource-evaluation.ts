import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartResourceEvaluationRequestSchema,
  StartResourceEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartResourceEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartResourceEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(StartResourceEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartResourceEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
