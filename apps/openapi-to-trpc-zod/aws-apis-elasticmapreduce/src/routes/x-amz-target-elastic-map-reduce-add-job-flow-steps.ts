import { initTRPC, TRPCError } from '@trpc/server'
import { AddJobFlowStepsInputSchema, AddJobFlowStepsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddJobFlowStepsRouter = t.router({
  postXAmzTargetElasticMapReduceAddJobFlowSteps: t.procedure
    .input(AddJobFlowStepsInputSchema)
    .output(AddJobFlowStepsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
