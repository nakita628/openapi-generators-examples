import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateTrialComponentRequestSchema,
  CreateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerCreateTrialComponent: t.procedure
    .input(CreateTrialComponentRequestSchema)
    .output(CreateTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
