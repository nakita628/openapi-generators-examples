import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateTrialComponentRequestSchema,
  UpdateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerUpdateTrialComponent: t.procedure
    .input(UpdateTrialComponentRequestSchema)
    .output(UpdateTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
