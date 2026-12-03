import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPlanRequestSchema, GetPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPlanRouter = t.router({
  postXAmzTargetAWSGlueGetPlan: t.procedure
    .input(Schema.toStandardSchemaV1(GetPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
