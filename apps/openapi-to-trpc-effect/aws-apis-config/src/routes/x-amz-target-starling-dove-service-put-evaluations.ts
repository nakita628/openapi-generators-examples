import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutEvaluationsRequestSchema, PutEvaluationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutEvaluationsRouter = t.router({
  postXAmzTargetStarlingDoveServicePutEvaluations: t.procedure
    .input(Schema.toStandardSchemaV1(PutEvaluationsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutEvaluationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
