import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddJobFlowStepsInputSchema, AddJobFlowStepsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddJobFlowStepsRouter = t.router({
  postXAmzTargetElasticMapReduceAddJobFlowSteps: t.procedure
    .input(Schema.toStandardSchemaV1(AddJobFlowStepsInputSchema))
    .output(Schema.toStandardSchemaV1(AddJobFlowStepsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
