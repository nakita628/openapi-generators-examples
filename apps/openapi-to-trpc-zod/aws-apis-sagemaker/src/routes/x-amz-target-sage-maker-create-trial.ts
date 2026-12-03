import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTrialRequestSchema, CreateTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrialRouter = t.router({
  postXAmzTargetSageMakerCreateTrial: t.procedure
    .input(CreateTrialRequestSchema)
    .output(CreateTrialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
