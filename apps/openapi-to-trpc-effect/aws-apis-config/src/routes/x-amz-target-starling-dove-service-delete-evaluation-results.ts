import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEvaluationResultsRequestSchema,
  DeleteEvaluationResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteEvaluationResultsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteEvaluationResults: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEvaluationResultsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEvaluationResultsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
