import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutExternalEvaluationRequestSchema,
  PutExternalEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutExternalEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutExternalEvaluation: t.procedure
    .input(Schema.toStandardSchemaV1(PutExternalEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutExternalEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
