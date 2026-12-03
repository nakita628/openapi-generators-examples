import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteTrialComponentRequestSchema,
  DeleteTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDeleteTrialComponent: t.procedure
    .input(DeleteTrialComponentRequestSchema)
    .output(DeleteTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
