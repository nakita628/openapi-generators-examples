import { initTRPC, TRPCError } from '@trpc/server'
import { CancelStepsInputSchema, CancelStepsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCancelStepsRouter = t.router({
  postXAmzTargetElasticMapReduceCancelSteps: t.procedure
    .input(CancelStepsInputSchema)
    .output(CancelStepsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
